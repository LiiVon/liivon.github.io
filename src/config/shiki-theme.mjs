/* ==========================================================================
   Shiki themes — monochrome by design.

   Syntax highlighting here carries NO hue at all: hierarchy between tokens
   is expressed through three gray steps and one italic, nothing else.
   Anything more would break the Black / White / Gray system.

   Shiki's theme format uses top-level `bg` / `fg` (not the VS Code
   `colors.editor.*` shape) plus a TextMate `settings` array.

   Light: #132019 (primary) · #4b5a51 (secondary) · #65746a (tertiary)
   Dark:  #edf3ee (primary) · #a8b7ad (secondary) · #83968a (tertiary)

   Backgrounds match --c-surface so a code block reads as part of the page
   rather than as an inserted box.
   ========================================================================== */

/** Everything not matched below stays at the darkest gray (the foreground). */
const base = {
  settings: { foreground: '#132019' },
}

export const grayLight = {
  name: 'liivon-gray-light',
  type: 'light',
  bg: '#f8faf7',
  fg: '#132019',
  settings: [
    base,

    // Comments step back to the quietest gray, italic to read as annotation.
    {
      scope: ['comment', 'comment.line', 'comment.block', 'punctuation.definition.comment'],
      settings: { foreground: '#65746a', fontStyle: 'italic' },
    },

    // Literals and structure sit one step below the foreground so keywords
    // stay the darkest thing on screen without ever becoming "bold".
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'constant.regexp',
        'punctuation',
        'punctuation.separator',
        'punctuation.terminator',
        'meta.brace',
        'keyword.operator',
        'keyword.operator.assignment',
        'variable',
      ],
      settings: { foreground: '#4b5a51' },
    },

    // Declarations, types and keywords keep full contrast.
    {
      scope: [
        'keyword',
        'keyword.control',
        'storage',
        'storage.type',
        'storage.modifier',
        'entity.name.type',
        'entity.name.class',
        'entity.name.tag',
        'support.type',
        'support.class',
        'entity.name.function',
        'support.function',
        'variable.other.member',
        'meta.preprocessor',
      ],
      settings: { foreground: '#132019' },
    },
  ],
}

const darkBase = {
  settings: { foreground: '#edf3ee' },
}

export const grayDark = {
  name: 'liivon-gray-dark',
  type: 'dark',
  bg: '#121b16',
  fg: '#edf3ee',
  settings: [
    darkBase,

    {
      scope: ['comment', 'comment.line', 'comment.block', 'punctuation.definition.comment'],
      settings: { foreground: '#83968a', fontStyle: 'italic' },
    },

    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'constant.regexp',
        'punctuation',
        'punctuation.separator',
        'punctuation.terminator',
        'meta.brace',
        'keyword.operator',
        'keyword.operator.assignment',
        'variable',
      ],
      settings: { foreground: '#a8b7ad' },
    },

    {
      scope: [
        'keyword',
        'keyword.control',
        'storage',
        'storage.type',
        'storage.modifier',
        'entity.name.type',
        'entity.name.class',
        'entity.name.tag',
        'support.type',
        'support.class',
        'entity.name.function',
        'support.function',
        'variable.other.member',
        'meta.preprocessor',
      ],
      settings: { foreground: '#edf3ee' },
    },
  ],
}
