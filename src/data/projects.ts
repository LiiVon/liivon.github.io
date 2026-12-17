/**
 * Project archive — the single source of truth for the home page, the project
 * index and every case-study page.
 *
 * Adding a project never requires touching a component: fill in the fields
 * below and it appears across the site automatically.
 */

export type ProjectStatus = 'In progress' | 'Maintained' | 'Archived' | 'Experiment'

/** Long-form body of /projects/<slug>. Every section is optional. */
export interface ProjectDetail {
  overview: string[]
  architecture?: string[]
  technical?: string[]
  challenges?: string[]
  learned?: string[]
}

export interface Project {
  /** Used as the URL segment: /projects/<slug>. Must be unique. */
  slug: string
  name: string
  /** One concise summary shown under the name in every list. */
  description: string
  /** Short discipline label used by the portfolio cards. */
  category: string
  /** Three concrete engineering details surfaced on the home page. */
  highlights: string[]
  tech: string[]
  year: string
  status: ProjectStatus
  /** Featured projects sort ahead of the others. */
  featured: boolean
  github?: string
  demo?: string
  detail?: ProjectDetail
}

export const projects: Project[] = [
  {
    slug: 'linux-performance-monitor',
    name: 'Linux Performance Monitor',
    description:
      '面向 Linux 主机的 Push 模式分布式性能监控系统：结合 /proc、内核模块 mmap 零拷贝与 eBPF TC 采集，经 gRPC 上报，最终在 Qt6 看板中实时呈现。',
    category: '可观测性',
    highlights: ['mmap + eBPF 混合采集', '有界队列解耦异步写库', 'ETag / 304 降低刷新开销'],
    tech: ['C++17', 'eBPF', 'Linux Kernel', 'gRPC', 'MySQL', 'Qt6'],
    year: '2026',
    status: 'Maintained',
    featured: true,
    github: 'https://github.com/LiiVon/perf_monitor',
    detail: {
      overview: [
        '一套基于 eBPF 与内核模块的 Linux 服务器性能监控系统，采用 Worker 主动推送的分布式架构，覆盖 CPU、内存、磁盘、网络、软中断与主机负载等指标。',
        '完整链路是 Worker → gRPC → Manager → MySQL / HTTP → Qt6：Worker 负责采集与上报，Manager 负责接收、缓存、持久化和查询，Qt 看板负责多主机切换与实时展示。',
      ],
      architecture: [
        '采集层：普通指标读取 /proc；CPU 统计与软中断采集下沉到内核模块并通过 mmap 共享环形缓冲区；网络流量通过挂载在 TC ingress / egress 的 eBPF 程序按网卡统计。',
        '传输层：Worker 通过 protobuf 与 gRPC 单次推送采样数据并设置 deadline；Manager 同时提供 gRPC 查询接口与 HTTP/JSON 实时接口。',
        '持久化层：实时接收回调只更新内存视图并写入有界队列，独立 Writer 线程将同一采样的多张表放入单个事务写入 MySQL，避免数据库抖动反压采集链路。',
        '展示层：Qt6 桌面看板支持 Windows / Linux 构建，提供六个页面、多主机切换、曲线展示与告警，并通过请求防重、5 秒超时、304 复用和采样时间去重减少无效重绘。',
      ],
      technical: [
        'mmap 零拷贝采集与自动降级：内核态写、用户态读，避免高采样频率下反复 copy_to_user；当 mmap 或 eBPF 在当前环境不可用时回退到 /proc，保证基本监控仍然可用。',
        '异步写库与背压控制：有界写队列隔离 gRPC 接收和 MySQL I/O；单采样事务保证跨表一致，配合连接池与 LRU 缓存控制资源占用。',
        '实时接口优化：/api/latest 根据数据版本生成 ETag，版本未变化直接返回 304；服务端复用相同版本 JSON，避免多客户端轮询时重复序列化。',
        '工程细节：多维度加权健康评分，统一转义 SQL 字符串，异步日志，以及收到 SIGTERM 时将队列中剩余采样写完后优雅退出。',
      ],
      challenges: [
        '实时接收与持久化的速度不匹配：如果把 MySQL 写入放在 gRPC 回调线程里，一次慢查询就会拖住整条接收链路。最终用有界队列和独立 Writer 线程把两者解耦。',
        '采集能力必须可降级：内核模块和 eBPF 带来更低的采集开销，但部署环境不一定支持。系统在初始化失败时自动回退 /proc，而不是让整个监控进程退出。',
        '多核主机上的 UI 重绘成本很高：Qt 端早期每轮都全量刷新所有页面，后来增加请求防重、采样时间去重、304 处理和只刷新当前 Tab，界面卡顿明显减少。',
      ],
      learned: [
        '可观测系统自身的开销必须足够低，否则测到的首先是自己。零拷贝、缓冲和批量写入的价值都在于不干扰被观测对象。',
        '性能优化不一定要更换技术栈。保留协议和表结构，只拆开接收与持久化、减少重复 JSON 构建和 UI 重绘，也能获得稳定的收益。',
        '一套系统是否可靠，往往取决于失败路径：降级采集、队列排空、连接池和优雅退出，比正常路径更能决定它能否长期运行。',
      ],
    },
  },
  {
    slug: 'transportamr',
    name: 'TransportAMR',
    description:
      '基于 ROS 2 Jazzy 的室内自主移动机器人系统，覆盖底盘与传感器、安全仲裁、Nav2/SLAM、Pure Pursuit / Stanley 路径跟踪、任务调度和 Gazebo 仿真闭环。',
    category: '自主机器人',
    highlights: ['18 个 ROS 2 包 · 94 个接口契约', '安全闸门唯一发布 /cmd_vel', 'Nav2 / SLAM / Gazebo 闭环'],
    tech: ['ROS 2 Jazzy', 'C++17', 'Nav2', 'SLAM', 'Gazebo', 'ros2_control'],
    year: '2026',
    status: 'Maintained',
    featured: true,
    github: 'https://github.com/LiiVon/TransportAMR',
    detail: {
      overview: [
        '一套面向室内运输场景的自主移动机器人系统，从底盘协议、传感器标准化、安全仲裁与诊断监控，一直覆盖到 Nav2 / SLAM、路径跟踪、任务调度和 Gazebo 仿真演示。',
        '工程目标是「每层只做一件事，层间只通过明确接口通信」：纯算法与 ROS 节点分离，同一个功能只保留一条合法调用路径，让系统可以被测试、追踪和替换。',
      ],
      architecture: [
        '接口层：按 core / navigation / mission / facility / fleet / business / site 等领域拆分为 7 个纯 IDL 包，共定义 94 个 msg / srv / action 契约。',
        '执行与安全层：robot_hardware 负责协议编解码、传输后端、运动学与 ros2_control 插件；导航、路径跟踪和遥控指令先进入 twist_mux，再通过安全闸门成为 /cmd_vel 的唯一发布者。',
        '感知与决策层：激光与 IMU 数据经过过滤后进入 Nav2 / SLAM，底盘与 EKF 提供里程计和统一 TF；路径跟踪实现 Pure Pursuit 与 Stanley，并输出可对比的误差数据。',
        '任务与仿真层：robot_tasks 负责订单路由、任务队列、站点序列、设施协同、充电和恢复策略；Gazebo 场景、桥接与 mock 后端用于无硬件闭环验证，诊断与故障监督持续观察整机状态。',
      ],
      technical: [
        '安全链收敛：/cmd_vel/nav2、/cmd_vel/tracking、/cmd_vel/teleop 先进入 /cmd_vel/muxed，再由安全闸门统一发布 /cmd_vel；急停与解除严格分离，遥控 deadman 超时 200ms 自动发零速。',
        '可验证的导航：mock 后端启用 /odom 反馈仿真，导航必须产生真实位移，否则宁可失败也不返回假成功；路径跟踪实验输出 CSV / JSON 误差结果，用于比较 Pure Pursuit 与 Stanley。',
        '任务与业务编排：mission_runner 用行为树组合导航动作、站点序列、设施预约、充电、暂停恢复与故障恢复；业务订单最终路由到统一工作流，并可通过 HTTP 操作台提交和追踪。',
        '工程约束：包内统一按 model / workflow / behavior / policy / routing / report / core 等目录分层，节点只负责装配，算法放在 core；check_conventions.py 对命名和目录约定执行门禁检查。',
      ],
      challenges: [
        '机器人系统最容易失控的地方是命令来源过多：导航、跟踪、遥控和恢复逻辑都可能发速度。项目把所有速度命令收进仲裁与安全闸门，让 /cmd_vel 只有一个合法发布者。',
        '真实硬件、mock 与 Gazebo 的行为必须一致：通过统一接口、可切换后端和里程计反馈仿真，让同一套任务和导航链路能在没有底盘的情况下完成回归测试。',
        '大工程很难靠记忆维护：18 个包、跨域接口和多种运行模式必须靠明确的分层、命名与检查脚本约束，避免业务逻辑散落到节点入口里。',
      ],
      learned: [
        '接口先行比先写节点更重要：先把消息、服务、Action 和唯一调用路径定清楚，后续的导航、任务和仿真才能并行演进。',
        '安全不是附加模块，而是系统结构的一部分。仲裁、安全闸门和单一发布者让急停、限速和遥控切换都有确定行为。',
        '仿真的价值不只是展示，而是让导航、任务编排和故障恢复拥有可重复、可观测的验证环境。',
      ],
    },
  },
  {
    slug: 'kine',
    name: 'Kine',
    description:
      '不依赖 CAD 内核的轻量级机构运动学仿真内核：支持 16 种运动副、Newton + SVD/LM 求解、BVH 干涉检查、曲线报表与离线 Web 播放器。',
    category: '运动学仿真',
    highlights: ['16 种运动副 · 6 自由度刚体', 'Newton + SVD / LM 求解器', 'BVH 干涉检查与 Web 播放器'],
    tech: ['C++17', 'Eigen', 'SVD / LM', 'BVH', 'CMake', 'Canvas 2D'],
    year: '2026',
    status: 'Maintained',
    featured: true,
    github: 'https://github.com/LiiVon/Kine',
    detail: {
      overview: [
        'Kine 是一个轻量级的机构运动学仿真内核，用于定义刚体与运动副、施加驱动、求解机构在时域上的位置 / 速度 / 加速度，并继续完成干涉检查、曲线绘制、报表导出和可视化播放。',
        '它不依赖任何 CAD 内核，既可以作为静态库嵌入机器人或机构仿真工程，也可以作为独立 CLI 使用；内置四连杆算例可直接与解析解对比。',
      ],
      architecture: [
        'core：纯数据契约、SO(3) 与位姿数学、16 种关节约束、自由度统计和求解器，只依赖 Eigen，不依赖宿主环境。',
        'host shim：用最小实现替代 CAD 宿主提供几何、装配、文档对象、表达式与事务能力，负责把业务对象翻译成求解输入。',
        'motion：单位换算、装配约束推副、BVH 干涉检查、曲线采样、JSON 序列化、HTML 报表和跨帧结果组织。',
        'app 与 web：CLI 提供 solve / dof / fourbar / interference / bench 等入口；零依赖 Canvas 2D 播放器支持时间轴、倍速、轨迹和刚体速度曲线。',
      ],
      technical: [
        '运动学建模：刚体支持 6 自由度位置与单位四元数；关节覆盖 8 种低副、3 种高副和 5 种耦合副，驱动函数支持常量、线性、余弦、周期、多项式、表格和用户表达式。',
        '时域求解：每帧组装关节残差与雅可比，先用 Newton + SVD 伪逆求最小范数步并获得秩信息，迭代超限或未收敛时降级为 LM 阻尼最小二乘；速度由线性方程求解，加速度由速度中心差分得到。',
        '规模与干涉：自动按连通分量拆分子机构并合并结果；干涉检查使用 BVH 粗筛加三角形精确求交，支持多帧并行和取消。',
        '结果消费与工程化：单次求解可同时导出 CSV、JSON、HTML 报表并生成机构文件；还包含静态注册、事务撤销、状态传播、单位换算、跨平台 CMake 构建和自写断言测试框架。',
      ],
      challenges: [
        '既要像 CAD Motion 一样具备装配与文档能力，又不能让求解器绑死在 CAD 内核上。最终把宿主能力压缩为 host shim，让 core 求解器只接收纯数据结构。',
        '纯 Newton 迭代在奇异位形或坏初值下容易失败：使用 SVD 处理冗余和降秩，再以 LM 作为收敛失败时的降级路径，并把迭代、降级、降秩和耗时写入统计。',
        '碰撞检查如果每帧对所有三角形做全量求交会非常慢：先用 BVH 缩小候选对，再做三角形精确求交，并按帧并行，才把批量仿真的时间压到可用范围。',
      ],
      learned: [
        '一个可复用仿真内核的关键不是功能数量，而是依赖方向：core 不知道 CAD、ROS 或 UI，结果才能被 CLI、静态库和 Web 播放器共同消费。',
        '数值求解器必须允许失败并记录失败：降级策略、求解统计和可重复的四连杆基准比「永远返回成功」更有工程价值。',
        '把求解、检查、导出和可视化拆成独立阶段，既能分别测试，也能让每个阶段只关心自己的数据契约。',
      ],
    },
  },
  {
    slug: 'miniorm',
    name: 'MiniORM',
    description:
      '轻量级的 C++20 ORM 框架：用 concepts 与 CRTP 做实体映射，提供链式查询构建、RAII 连接池与事务，以及 MySQL 直连和内存型适配器。',
    category: '数据访问',
    highlights: ['C++20 concepts + CRTP 实体映射', '链式 QueryBuilder 与条件组合', 'RAII 连接池、事务与 MySQL 适配'],
    tech: ['C++20', 'Concepts', 'CRTP', 'MySQL', 'CMake'],
    year: '2026',
    status: 'Maintained',
    featured: true,
    github: 'https://github.com/LiiVon/MiniORM',
    detail: {
      overview: [
        'MiniORM 是一个轻量级、现代化的 C++20 对象关系映射框架，把查询构建、实体映射、连接管理、事务与数据库适配收进一套统一抽象。',
        '使用时从 miniorm.hpp 的 MiniORM 门面进入，连接对象交给 EntityManager<T>；后者读取 EntityMetadata<T>，通过 QueryBuilder 生成 SQL，再由 IDatabaseConnection 与适配器执行并反序列化回实体。',
      ],
      architecture: [
        'core：放置 concepts、traits、平台配置和字符串工具，用编译期约束筛掉不可映射类型，并统一 SQL 类型映射与转义。',
        'entity：Entity<Derived> CRTP 基类、EntityModel 概念、字段标记与 EntityMetadata<T> 组成元数据层；EntityManager<T> 负责 save / remove / find / count / exists。',
        'query：Condition 与字段表达式负责 AND / OR / NULL 等条件组合，QueryBuilder 提供 select / insert / update / delete 的链式接口、排序与分页。',
        'connection 与 adapter：提供连接池、健康检查、重连、监控统计、作用域连接和事务 RAII；当前包含 MySQL 直连适配和便于测试的内存型回退实现。',
      ],
      technical: [
        '现代 C++ 接口：通过 concepts 约束实体类型，用 CRTP 让实体获得统一接口，再以字段标记和 traits 把成员映射到列与 SQL 类型。',
        '连接生命周期：连接池负责 acquire / release / cleanup / shutdown，封装层维护连接状态、健康检查与统计，作用域 Guard 在离开作用域时自动归还连接。',
        '事务管理：Transaction 对象把 begin / commit / rollback 与对象生命周期绑定，未提交的异常路径可以自动回滚，减少手写错误处理。',
        '可测试性：测试用 fake 结果集、语句和连接替代真实数据库，让 concepts、查询构建、实体映射和连接接口可以在无 MySQL 环境中运行；同时提供 MySQL 集成测试与 CMake / ctest 构建。',
      ],
      challenges: [
        'C++ 没有语言级反射：字段元数据必须在宏、模板与类型特征之间做取舍。Meta 过多会变成黑箱，过少则让实体声明冗长；最终把映射集中在 EntityMetadata 与少量声明辅助中。',
        '数据库值并不总能无损映射到 C++ 类型：NULL、数值宽度与字符串格式都需要在 traits 和反序列化阶段有明确定义，否则边界情况会藏到业务代码里。',
        '连接池与事务涉及并发和异常路径：连接借出后若在异常中未归还，池会逐渐耗尽；通过 RAII Guard 与析构回滚，把资源释放从业务流程变成确定行为。',
      ],
      learned: [
        'ORM 的核心不是拼接 SQL，而是在 C++ 类型系统与关系模型之间建立可检查、可解释的映射边界。',
        'C++20 concepts 与 CRTP 能把一部分约定从运行时报错提前到编译期，同时保留轻量、零额外运行层的接口体验。',
        '连接池和事务最适合用 RAII 表达：资源何时归还、异常时是否回滚，应该由对象生命周期而不是调用者的记忆保证。',
      ],
    },
  },
  {
    slug: 'light-reactor',
    name: 'Light Reactor',
    description:
      '面向高并发 TCP 服务的 C++17 Reactor 网络框架：主从 Reactor、epoll / WSPoll 跨平台适配、长度帧协议、定时器、异步日志、背压与优雅停机。',
    category: '网络框架',
    highlights: ['主从 Reactor · One Loop Per Thread', 'epoll / WSPoll 双平台', '长度帧、背压、指标与优雅停机'],
    tech: ['C++17', 'Reactor', 'epoll / WSPoll', 'yaml-cpp', 'Prometheus'],
    year: '2026',
    status: 'Maintained',
    featured: true,
    github: 'https://github.com/LiiVon/Cpp--Reactor-Framework',
    detail: {
      overview: [
        'Light Reactor 是一个面向高并发 TCP 服务的 C++17 Reactor 网络框架，当前支持 Windows 与 Linux 双平台，并以 EchoServer 作为可运行基线和压测入口。',
        '框架同时覆盖网络事件、连接生命周期和工程化能力：主从 Reactor、Socket 抽象、长度帧编解码、可取消定时器、异步日志、配置重载、线程池、背压、Prometheus 指标与优雅退出。',
      ],
      architecture: [
        '事件核心：EventLoop 采用 One Loop Per Thread，内含任务队列与定时任务队列；Poller 工厂在 Linux 创建 EpollPoller、Windows 创建 WSPollPoller，Channel 负责 fd 事件注册和回调分发。',
        '连接与服务：Socket / SocketUtils 封装平台生命周期与非阻塞语义，Acceptor 负责监听接入，TcpConnection 管理单连接状态机与收发缓冲，TcpServer 负责连接接入、分发和空闲连接回收。',
        '协议与增强能力：内置 4 字节网络字节序长度头，处理 TCP 半包与粘包；支持 PING/PONG 心跳、RunAfter / RunAt / RunEvery / Cancel 定时器、ThreadPool 业务派发和 YAML 配置变更回调。',
        '可观测与稳定性：Logger 提供控制台、普通文件、错误文件等多输出器；发送缓冲超过高水位触发背压日志；周期输出连接统计与 Prometheus 文本指标，优雅停机时先停止接入并在超时后关闭剩余连接。',
      ],
      technical: [
        '主从 Reactor：主循环只负责 accept 新连接，子循环线程处理各自连接上的 IO 事件与业务回调，通过任务队列跨线程投递，避免单线程承担全部连接事件。',
        '长度帧协议：帧头为 4 字节网络字节序 payload 长度，解码器在缓冲中处理拆包、粘包和非法长度；脚本 lf_client.py 与 fault_injection.py 可验证正常帧和异常流量。',
        '背压与退出：默认发送高水位 256KB，慢连接会触发回调与日志；收到退出信号后先停止接收、刷新在途发送并关闭活动连接，超过 5 秒再强制收尾。',
        '工程化验证：Linux + Windows GitHub Actions CI 覆盖构建与测试，Python echo_bench 统计 QPS、Avg、P50、P95、P99，tests 覆盖定时器、长度帧和连接生命周期，故障注入覆盖半包中断、超大帧和心跳链路。',
      ],
      challenges: [
        'Linux 与 Windows 的 IO 多路复用和连接语义不同：epoll 与 WSPoll 的差异被收进 Poller 实现，非阻塞 connect 的成功 / 进行中判定也在平台封装中对齐，上层连接代码只面对统一接口。',
        '跨线程退出最容易出现悬空回调或任务无法收束：EventLoop 析构、ThreadPool 关闭和任务提交使用同步保护，并让定时器支持取消与动态 poll 超时。',
        '服务端面对慢客户端时不能无限堆积发送缓冲：通过高水位回调暴露背压，再配合空闲连接回收和定时统计，把异常连接对内存与线程的影响限制在可控范围内。',
      ],
      learned: [
        'Reactor 的难点不在 poll 调用，而在所有权与线程边界：EventLoop、Channel、TcpConnection 的创建、注销和销毁顺序必须明确。',
        '一个网络框架是否可信，取决于异常流量和退出路径：半包、粘包、超大帧、慢连接、心跳和优雅停机都应该有可重复的验证方式。',
        '跨平台并非把所有分支堆进业务层，而是把平台差异限制在最小抽象中，再用 CI 在 Linux 与 Windows 同时回归。',
      ],
    },
  },  {
    slug: 'ai-cloud-storage',
    name: 'AI Cloud Storage',
    description:
      '基于 C++17 与 FastCGI 的私有云文件平台：支持 2GB 分片续传、MD5 秒传、FastDFS 引用计数去重、React 前端与 FAISS 语义检索。',
    category: 'AI 云存储',
    highlights: ['20MB 分片续传 · 2GB 上限', 'FastDFS + Redis 引用计数去重', 'DashScope + FAISS 语义检索'],
    tech: ['C++17', 'FastCGI', 'FastDFS', 'MySQL', 'Redis', 'React', 'FAISS', 'Docker'],
    year: '2026',
    status: 'Maintained',
    featured: false,
    github: 'https://github.com/LiiVon/AI_Cloud_Storage',
    detail: {
      overview: [
        'AI 云存储是一个可私有部署的私有云文件管理平台：后端使用 C++17 + FastCGI prefork 进程池，前端使用 React 18 + Tailwind CSS，存储与缓存依赖 FastDFS、MySQL 和 Redis。',
        '除了上传下载、秒传、分片断点续传、分享广场、分享小组与图床，系统还接入了视觉理解与文本向量化：上传后异步生成文件描述，再用自然语言做语义搜索。',
      ],
      architecture: [
        '四个 Docker 容器：acs_gateway 承载 nginx、HTTPS、React 静态资源和 FastDFS tracker / storage；acs_app 运行 FastCGI 业务服务；acs_mysql 与 acs_redis 只通过内部服务名访问。',
        '后端分层：FcgiServer → Router → Middleware 链 → Handler → Service → MysqlPool / RedisPool / FdfsWrapper / AiService，依赖保持单向，入口不直接处理业务细节。',
        '文件链路：nginx 将 /api/* 反向代理到 acs_app:18080，FastDFS 负责文件实体存储并通过 /group1/... 直出；MD5 去重、引用计数和用户文件关系由 MySQL 与 Redis 协同维护。',
        'AI 链路：上传成功后投递异步 AI 任务，使用 DashScope qwen-vl / text-embedding 生成描述与向量，再写入 FAISS 索引供自然语言检索；AI Key 按用户独立配置。',
      ],
      technical: [
        '大文件与秒传：普通上传支持 multipart，大文件按 20MB 分片、单文件上限 2GB，Redis 记录已到达分片以支持断点续传；MD5 命中后只增加引用计数并复用已有文件实体。',
        '安全的删除语义：file_info.count 记录文件实体被多少用户持有，秒传、分享和转存都复用同一实体；删除时计数递减，只有归零才执行 FastDFS 物理删除，并用原子操作避免并发重复删除。',
        '认证与分享：密码采用 PBKDF2 加盐哈希并兼容存量 MD5 透明升级；登录 Token 存 Redis 并带 24 小时 TTL；分享支持全站广场、下载排行和小组三态可见范围。',
        '部署与质量：Docker Compose v2 多阶段构建，启动顺序由 healthcheck + depends_on 保证；GitHub Actions 执行 build-and-test，并在 tag 时构建镜像。',
      ],
      challenges: [
        '去重系统里删除比写入危险：多个用户共享同一文件时，任何一次普通删除都不应删掉物理文件。最终用引用计数加原子递减解决竞态，归零后才触发 FastDFS 删除。',
        'FastCGI prefork 把连接池打散到每个 worker 进程：进程太少吞吐不足，太多则每进程连接数十倍膨胀，需要在进程数与单进程连接上限之间取平衡。',
        'AI 能力不能阻塞上传：视觉描述与向量化依赖外部模型服务，耗时和稳定性都不可控，因此通过任务队列异步执行；FAISS 索引则通过快照加增量维护，避免重启时全量重建。',
      ],
      learned: [
        '把 AI 接入传统后端时，异步队列和可观测的失败重试比更换模型更影响整体体验：上传主链路必须始终快速、确定。',
        '云存储的核心不是「把文件写进去」，而是定义文件实体、用户引用和分享关系之间的生命周期，尤其是什么时候可以安全删除。',
        '容器化不是最后一步打包，而是把服务边界、健康检查、启动顺序和持久卷一起设计清楚。',
      ],
    },
  },
]

/** Featured first, preserving the curated order above. */
export const sortedProjects: Project[] = [...projects].sort((a, b) => {
  if (a.featured !== b.featured) return a.featured ? -1 : 1
  return b.year.localeCompare(a.year)
})

export const featuredProjects = sortedProjects.filter((project) => project.featured)

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}