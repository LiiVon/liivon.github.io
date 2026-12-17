export const site = {
  name: 'LiiVon',
  personName: '李泽',
  url: 'https://liivon.github.io',
  title: 'LiiVon — C++ 开发者与系统构建者',
  role: 'C++ 开发者 · 系统与基础设施',
  description:
    '李泽（LiiVon）的个人作品集与技术博客：构建 Linux 性能监控、ROS 2 自主移动机器人、机构运动学仿真内核、C++17 Reactor 网络框架、C++20 ORM 与 AI 云存储，也记录底层系统、机器人与 AI 方向的实践。',
  bio: '把底层系统做成能运行、能观测，也能讲清楚的东西。',
  intro:
    '我是李泽（LiiVon），专注于 C++、Linux 与系统软件。这里展示我真正构建过的项目，以及每一步背后的约束、取舍与实现。',
  email: '2671749518@qq.com',
  github: 'https://github.com/LiiVon',
  csdn: 'https://blog.csdn.net/2501_93688835',
  currentProject: 'Linux Performance Monitor',
} as const

export const nav = [
  { label: '作品', href: '/#work', section: 'home' },
  { label: '项目索引', href: '/projects', section: 'projects' },
  { label: '博客', href: '/blog', section: 'blog' },
] as const

export const focus = ['C++', 'Linux', 'Systems', 'Robotics', 'AI'] as const

export const exploring = [
  'Modern C++',
  'eBPF',
  'Linux Internals',
  'Nav2 / SLAM',
  'Motion Planning',
  'AI Systems',
] as const

export const workingPrinciples = [
  {
    title: '先理解边界，再选择抽象',
    body: '零拷贝、安全边界和数值求解不是术语，而是对延迟、可靠性与复杂度的明确取舍。',
  },
  {
    title: '从内核一路做到界面',
    body: '既关心内核采样、机器人安全链和运动学求解，也在意数据最终如何抵达可用的看板或浏览器。',
  },
  {
    title: '把问题写下来',
    body: '项目之外的博客记录实现过程：哪些方案失败过，为什么返工，以及后来怎样验证。',
  },
] as const

export const stack = [
  'C++17 / 20',
  'Linux',
  'eBPF',
  'gRPC',
  'epoll / WSPoll',
  'ROS 2',
  'Nav2',
  'Gazebo',
  'Eigen',
  'Concepts / CRTP',
  'MySQL',
  'Redis',
  'FastDFS',
  'Docker',
  'Qt6',
  'yaml-cpp',
  'Prometheus',
] as const