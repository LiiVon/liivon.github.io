/* ==========================================================================
   Article page interactions
   - code copy buttons
   - lazy Mermaid diagrams with theme sync
   - active table of contents + reveal affordance
   - reading progress bar
   ========================================================================== */

const FONT_STACK =
  "'IBM Plex Sans Variable', 'IBM Plex Sans', 'PingFang SC', 'Microsoft YaHei', sans-serif"

function installCopyButtons(): void {
  document.querySelectorAll<HTMLPreElement>('pre.astro-code').forEach((pre) => {
    const code = pre.querySelector('code')
    const wrap = pre.parentElement
    if (!code || !wrap) return
    if (pre.dataset.language === 'mermaid') return

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'copy-btn'
    btn.textContent = '复制'
    btn.setAttribute('aria-label', '复制代码')
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent ?? '')
        btn.textContent = '已复制'
      } catch {
        btn.textContent = '复制失败'
      }
      window.setTimeout(() => {
        btn.textContent = '复制'
      }, 1500)
    })
    wrap.appendChild(btn)
  })
}

type ThemeVars = Record<string, string>

function lightVars(): ThemeVars {
  return {
    primaryColor: '#fbfdfa',
    primaryTextColor: '#132019',
    primaryBorderColor: '#1d6848',
    lineColor: '#65746a',
    secondaryColor: '#e9eee9',
    tertiaryColor: '#e9eee9',
    noteTextColor: '#132019',
    textColor: '#132019',
    nodeBorder: '#cbd6cd',
    clusterBkg: '#f3f6f2',
    clusterBorder: '#cbd6cd',
    fontFamily: FONT_STACK,
  }
}

function darkVars(): ThemeVars {
  return {
    primaryColor: '#1a251f',
    primaryTextColor: '#edf3ee',
    primaryBorderColor: '#7cc9a2',
    lineColor: '#a8b7ad',
    secondaryColor: '#141d18',
    tertiaryColor: '#141d18',
    noteTextColor: '#edf3ee',
    textColor: '#edf3ee',
    nodeBorder: '#304138',
    clusterBkg: '#0d1411',
    clusterBorder: '#304138',
    fontFamily: FONT_STACK,
  }
}

function resolvedTheme(): 'light' | 'dark' {
  const attr = document.documentElement.getAttribute('data-theme') || 'system'
  if (attr === 'dark') return 'dark'
  if (attr === 'light') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

async function installMermaid(): Promise<void> {
  const sources = document.querySelectorAll<HTMLPreElement>('pre.astro-code[data-language="mermaid"]')
  if (sources.length === 0) return

  const mermaid = (await import('mermaid')).default
  const diagrams: { container: HTMLElement; source: string }[] = []

  for (const pre of sources) {
    const wrap = pre.parentElement
    if (!wrap) continue
    const source = pre.textContent ?? ''
    const container = document.createElement('div')
    container.className = 'mermaid-container'
    try {
      const id = 'mmd-' + Math.random().toString(36).slice(2, 9)
      const { svg } = await mermaid.render(id, source)
      container.innerHTML = svg
    } catch {
      container.textContent = source
    }
    pre.replaceWith(container)
    diagrams.push({ container, source })
  }

  const renderAll = async (): Promise<void> => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'strict',
      themeVariables: resolvedTheme() === 'dark' ? darkVars() : lightVars(),
    })
    for (const diagram of diagrams) {
      try {
        const id = 'mmd-' + Math.random().toString(36).slice(2, 9)
        const { svg } = await mermaid.render(id, diagram.source)
        diagram.container.innerHTML = svg
      } catch {
        diagram.container.textContent = diagram.source
      }
    }
  }

  await renderAll()

  const observer = new MutationObserver(() => {
    void renderAll()
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
}

function installToc(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc-link'))
  if (links.length === 0) return

  const map = new Map<string, HTMLAnchorElement>()
  for (const link of links) {
    const href = link.getAttribute('href') || ''
    if (href.startsWith('#')) map.set(href.slice(1), link)
  }

  const heads = Array.from(
    document.querySelectorAll<HTMLElement>('.prose h2[id], .prose h3[id]'),
  )
  if (heads.length === 0) return

  const visible = new Set<string>()
  const setActive = (): void => {
    let activeId: string | null = null
    for (const heading of heads) {
      if (visible.has(heading.id)) {
        activeId = heading.id
        break
      }
    }
    if (!activeId) {
      for (const heading of heads) {
        if (heading.getBoundingClientRect().top < 116) activeId = heading.id
      }
    }
    for (const link of links) link.removeAttribute('data-active')
    if (activeId && map.has(activeId)) map.get(activeId)!.setAttribute('data-active', '')
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = (entry.target as HTMLElement).id
        if (entry.isIntersecting) visible.add(id)
        else visible.delete(id)
      }
      setActive()
    },
    { rootMargin: '-96px 0px -68% 0px', threshold: 0 },
  )

  for (const heading of heads) observer.observe(heading)
  setActive()
}

function installTocReveal(): void {
  const aside = document.querySelector<HTMLElement>('.article-aside')
  if (!aside) return
  const anchor = aside.querySelector<HTMLButtonElement>('.toc-anchor')
  const HIDE_DELAY = 2500
  let timer: number | undefined

  const open = (): void => {
    if (timer !== undefined) window.clearTimeout(timer)
    aside.setAttribute('data-open', '')
    anchor?.setAttribute('aria-expanded', 'true')
  }

  const scheduleClose = (): void => {
    if (timer !== undefined) window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      if (aside.hasAttribute('data-pinned')) return
      aside.removeAttribute('data-open')
      anchor?.setAttribute('aria-expanded', 'false')
    }, HIDE_DELAY)
  }

  aside.addEventListener('mouseenter', open)
  aside.addEventListener('mouseleave', scheduleClose)

  anchor?.addEventListener('click', (event) => {
    event.preventDefault()
    if (aside.hasAttribute('data-pinned')) {
      aside.removeAttribute('data-pinned')
      aside.removeAttribute('data-open')
      anchor.setAttribute('aria-expanded', 'false')
    } else {
      aside.setAttribute('data-pinned', '')
      if (timer !== undefined) window.clearTimeout(timer)
      aside.setAttribute('data-open', '')
      anchor.setAttribute('aria-expanded', 'true')
    }
  })
}

function installReadingProgress(): void {
  const bar = document.getElementById('reading-progress-bar')
  const body = document.querySelector<HTMLElement>('.prose')
  if (!bar || !body) return

  let ticking = false
  const update = (): void => {
    const rect = body.getBoundingClientRect()
    const viewport = window.innerHeight
    const total = Math.max(body.offsetHeight - viewport * 0.55, 1)
    const travelled = Math.min(Math.max(-rect.top + viewport * 0.25, 0), total)
    bar.style.transform = `scaleX(${travelled / total})`
    ticking = false
  }

  const onScroll = (): void => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(update)
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
}

installCopyButtons()
void installMermaid()
installToc()
installTocReveal()
installReadingProgress()