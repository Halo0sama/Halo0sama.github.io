import type { ProjectDetail } from './types'

export const skylarkDetails: Record<string, ProjectDetail> = {
  voice: {
    eyebrow: '全天候端侧语音私人助理',
    motif: 'waveform',
    specs: [
      { label: '运行平台', value: 'Android 8.0+ · Jetpack Compose' },
      { label: '端侧模型', value: 'Silero VAD + CAM++ 192 维声纹' },
      { label: '音频路由', value: '独立录放绑定 · 静音路由核对' },
      { label: '数据存储', value: '本地 SQLite 事务 + Outbox 重试' },
    ],
    highlights: [
      {
        badge: '端云协同音频',
        title: '16 kHz 持续聆听与端侧人声切段',
        detail:
          '前台服务持续采集音频并由本地 ONNX Runtime 驱动 Silero VAD 切分人声片段（异常时自动退回能量检测），经有界队列串行消化，单段失败完全隔离且最长 30 秒强制切片。',
      },
      {
        badge: '身份与记忆',
        title: '多人分离、声纹归档与主人画像保护',
        detail:
          '云端异步 DIAR 按真实 PCM 时长拆句回写，本地 CAM++ 192 维声纹跨批匹配而不盲目合并人物；后台记忆压缩严格隔离来源，限制旁人或视频内容改写主人画像。',
      },
      {
        badge: '局部音频路由',
        title: '免 Shizuku 的独立录放绑定',
        detail:
          '输入与输出设备分别持久化并随插拔自动刷新，不强占系统全局媒体策略；播报前先以静音等待实际 AudioTrack 路由确认再送入正文，默认关闭共享蓝牙通话链路保护音质。',
      },
      {
        badge: '克制交互',
        title: '多档旁听策略与崩溃安全模式',
        detail:
          '支持克制、主动、唤醒、仅聆听（文字/静默）及安静模式即刻打断；捕获 Java 或原生崩溃后自动切入兼容模式，拦截自动推理并完整保留个人记录与日志。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '端侧采音与静音过滤',
        detail: '前台服务绑定指定麦克风采集 16 kHz PCM，本地 Silero VAD 带前后缓冲切出有效人声段。',
      },
      {
        step: '02',
        title: '转写与克制旁听决策',
        detail:
          '云端 ASR 产出原话并结合近期对话与滚动摘要判断是否开口，命中后先落库再串行 TTS 播报。',
      },
      {
        step: '03',
        title: '异步说话人分离与归档',
        detail:
          '累积批次触发云端 DIAR 拆句并与本地 CAM++ 声纹库匹配，在同一事务中更新可见时间线与人物档案。',
      },
      {
        step: '04',
        title: '事务压缩与长期记忆同步',
        detail:
          '窗口超限或跨天触发后台压缩，同事务提交滚动摘要、主人画像与游标，断网时由 Outbox 退避重试。',
      },
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3 Expressive',
      'ONNX Runtime Android',
      'Silero VAD / CAM++',
      'SQLite Outbox',
      'NanoHTTPD REST/MCP',
    ],
    architecture: [
      {
        title: '复合游标与严格事务边界',
        detail:
          'DIAR 拆句回写、人物更新与记忆压缩全部落入 SQLite 事务边界，以 (timestamp, id) 双游标消除同毫秒漏记；待分离原话构成压缩屏障，防止旧结果覆盖人工修正。',
      },
      {
        title: '构建期模型校验与原生容错',
        detail:
          '端侧 VAD 与声纹模型在构建期执行 SHA-256 强制校验，杜绝静默残缺包；升级 ONNX Runtime 规避高通 SME2 指令崩溃，并配套独立崩溃恢复状态机防止循环闪退。',
      },
      {
        title: '角色卡、课表与本地扩展接口',
        detail:
          '支持 Tavern V1/V2 角色卡与双关键词世界书、ICS 课表及优先级叠加定时规则，并在本机回环端口暴露随服务启停的 REST/MCP 能力。',
      },
    ],
    usageNote:
      '需自备对话模型与语音服务凭据，独立音频设备绑定无需 Shizuku；已接入云雀中枢，支持角色与画像共享，以及与「眠钟」联动在入睡后自动停麦与醒来恢复。',
    related: ['skylark', 'sleep', 'spark', 'route'],
  },

  express: {
    eyebrow: '本地优先的多源快递聚合台',
    motif: 'ledger',
    specs: [
      { label: '运行平台', value: 'Android 8.0+ · Material 3 Expressive' },
      { label: '聚合来源', value: '小米 / 京东 / 淘宝 / 拼多多 + 快递100' },
      { label: '智能预测', value: '真实轨迹驱动 AI 小时级送达推算' },
      { label: '隐私边界', value: '纯本地持久化 · 无自建后端与统计' },
    ],
    highlights: [
      {
        badge: '四源多账号',
        title: '跨平台包裹统一聚合与去重合并',
        detail:
          '支持四平台多账号并行同步，辅以快递100 兜底与无障碍页面导入；按运单号以固定优先级合并去重，完整保留手动改名、分区调整与取件码提取结果。',
      },
      {
        badge: '小时级预测',
        title: '基于真实轨迹的 AI 送达时间与进度推算',
        detail:
          '结合物理轨迹节点、实际承运商、收件地址与北京时间，由 AI 独立估算小时级送达时间与运输进度；输入指纹精准管理缓存，轨迹变化即失效重算。',
      },
      {
        badge: '云雀管家',
        title: '可操作包裹的内置对话与定时日报',
        detail:
          '内置助手「云雀」可通过工具直接改名、切换状态、开关重点跟踪或触发同步，并在回复中嵌入交互式快递卡片；支持按星期定时推送每日快递日报。',
      },
      {
        badge: '全场景视图',
        title: '月历排期、桌面小组件与异动巡检',
        detail:
          '提供在途/已完成/异常三页签、快递月历与本地渲染的桌面小组件，后台批量提炼冗长商品名；重点包裹支持 WorkManager 每 30 分钟巡检并提醒异动。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '多源账号认证与并行抓取',
        detail:
          '经官方扫码或 H5 绑定各平台账号，同步引擎以 Mutex 串行调度、跨平台并行拉取订单与物流。',
      },
      {
        step: '02',
        title: '运单归一化与商品溯源',
        detail:
          '按运单号合并渠道数据、提取取件码、补查商品封面，并由后台分批将冗长标题压缩为简洁短名。',
      },
      {
        step: '03',
        title: '轨迹路由与 AI 送达推算',
        detail:
          '按源路由拉取完整轨迹，以缓存友好的稳定提示词请求小时级预测并原子写回，拦截过时并发响应。',
      },
      {
        step: '04',
        title: '多端呈现与中枢联动',
        detail:
          '即时刷新列表、月历与桌面小组件，定时触发快递日报，并按授权向云雀中枢广播脱敏汇总快照。',
      },
    ],
    techStack: [
      'Kotlin',
      'Android ViewBinding',
      'Material 3 Expressive',
      'OkHttp & Coroutines',
      'WorkManager & AppWidget',
      'NanoHTTPD CLI/MCP',
      'Skylark SDK',
    ],
    architecture: [
      {
        title: '前缀缓存友好的预测管线',
        detail:
          '将固定规则、承运商信息与正序物流轨迹置于请求前半段，易变的当前小时放在尾部以提升 DeepSeek KV 缓存命中；通过 aiPredictionKey 指纹避免无变化重复计费。',
      },
      {
        title: '渠道解耦与承运商分离存储',
        detail:
          '通过 source 与 queryChannel 隔离小米加密接口、京东隐藏 WebView、淘宝 mtop/SSR 与拼多多捕获链路，并将平台聚合名与实际承运商独立存储以提升推算精度。',
      },
      {
        title: '可独立脱离的脱敏中枢接入',
        detail:
          '接入云雀中枢仅发布汇总件数快照（不含运单号、姓名、地址或商品明细），中枢未安装或未运行时仍完整独立工作。',
      },
    ],
    usageNote:
      '需登录对应平台账号（快递100 与 OpenAI 兼容 AI 接口为可选），无障碍导入与 Shizuku 均为可选增强；支持同步云雀中枢 AI 配置并推送快递更新事件。',
    related: ['skylark', 'notice', 'voice', 'spark'],
  },

  spark: {
    eyebrow: '让旧笔记流回行动的 AI 工作台',
    motif: 'constellation',
    specs: [
      { label: '多端平台', value: 'Android (Compose) · macOS 14+ (SwiftUI)' },
      { label: '核心范式', value: '不可变原层 + 工具 Agent + LLM Wiki' },
      { label: '全文索引', value: 'SQLite FTS4 (Android) / FTS5 (macOS)' },
      { label: '生态集成', value: '小米笔记 · Obsidian · GitHub/本地仓库' },
    ],
    highlights: [
      {
        badge: 'LLM Wiki',
        title: '全自动分类、碎片统合与可溯源知识库',
        detail:
          '遵循「骨架定规范，AI 负责生产」，内置 Agent 通过工具自主完成旧笔记分类、跨年份碎片统合、增量知识库编译与行动方案扩充，所有产出均保留原文引用链接。',
      },
      {
        badge: '每日一分钟',
        title: '按个人偏好挑出的每日灵感卡片与月历',
        detail:
          '结合可编辑偏好从旧笔记库挑选最值得重看的一条片段，凝练为 140 字以内的灵感卡片与点评，经系统精确闹钟或 macOS LaunchAgent 定时送达，随时在纯本地日历回看。',
      },
      {
        badge: 'Mac 双看板',
        title: '30 天待办与灵感双看板及代码证据链',
        detail:
          '尚未发布的 macOS 原生版进一步打通 GitHub 提交/PR/Release 与只读本地仓库，用真实代码与交付物核对近期笔记中的待办与想法，把零散灵感串成可执行推进板。',
      },
      {
        badge: '低成本循环',
        title: '确定性前缀缓存与本机 CLI 自动化',
        detail:
          '静态系统提示与有序工具声明最大化多轮工具调用的前缀缓存命中率，实时展示命中统计并在高峰计价时段二次确认；双端均提供本机 HTTP CLI 供外部脚本调度。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '只读同步与原层固化',
        detail:
          '增量同步小米笔记及附件（Mac 版同时支持 Obsidian 与 GitHub/本地仓库扫描），原文严格只读写入 SQLite 与全文索引。',
      },
      {
        step: '02',
        title: '多阶段 Agent 知识生产',
        detail:
          '按序执行分类、碎片统合、知识库编译与灵感扩充，每步在独立工具子集下经 SSE Agent Loop 自主落库。',
      },
      {
        step: '03',
        title: '每日选卡与 Obsidian 双链回写',
        detail:
          '定时生成当日灵感卡片并推送通知；通过 SAF 或本地目录将知识页与双链同步至 Obsidian，绝不覆盖外部同名文件。',
      },
      {
        step: '04',
        title: '对话检索与行动沉淀',
        detail:
          '在「问云雀」中对话检索全库与知识页，重要讨论可一键沉淀回 Wiki，Mac 版可直接口语勾选待办完成。',
      },
    ],
    techStack: [
      'Kotlin / Jetpack Compose',
      'Swift 5.9 / SwiftUI / AppKit',
      'SQLite FTS4 & FTS5',
      'DeepSeek Anthropic SSE Loop',
      'Obsidian Markdown & SAF',
      'macOS Keychain & LaunchAgent',
    ],
    architecture: [
      {
        title: '不可变原文与可重算衍生层隔离',
        detail:
          '笔记原文层完全只读，所有分类、统合、知识库页与灵感卡落在独立表与导出目录，任意阶段均可整库清空重算而不影响原始记录；并发任务采用原子占用锁防冲突。',
      },
      {
        title: '确定性前缀缓存与成对上下文裁剪',
        detail:
          '时间与库统计统一注入用户消息以保持系统提示和按名排序工具表逐字节稳定；超预算时按完整「调用-结果」轮次成对裁剪，避免孤立工具块引发协议错误。',
      },
      {
        title: '零第三方依赖与严格凭证隔离',
        detail:
          'macOS 原生版零外部依赖，API Key、GitHub PAT 与 Cookie 仅存系统 Keychain 且不进数据库或日志；本地文件工具显式屏蔽常见凭证与数据库路径。',
      },
    ],
    editions: [
      {
        name: 'Android 移动版',
        status: '已公开 · GitHub',
        detail:
          '基于 Compose + Material 3 Expressive 构建，专注小米笔记增量同步、16 工具内置流水线、LLM Wiki 知识库、系统精确闹钟每日卡片与 SAF 回写 Obsidian。',
      },
      {
        name: 'macOS 原生桌面版',
        status: '未发布 · 本机开发中',
        detail:
          '纯 SwiftUI + AppKit 零依赖重写，扩展 30 天待办与灵感双看板、GitHub/本地仓库证据核对、一键全流程、高峰计价提醒与 Keychain/LaunchAgent 深度集成。',
      },
    ],
    usageNote:
      '需自备 DeepSeek（Anthropic 兼容端点）API Key 与可选的小米账号/Obsidian 目录授权；Android 版已接入云雀中枢，可按授权提供候选记忆并广播每日灵感卡片事件。',
    related: ['skylark', 'voice', 'express', 'notice'],
  },

  skylark: {
    eyebrow: '本地优先的跨应用 AI 中枢',
    motif: 'constellation',
    specs: [
      { label: '运行平台', value: 'Android 8.0+ · 免 Root / 免 Shizuku' },
      { label: '跨应用协议', value: 'Binder / ContentProvider v1 + 签名固定' },
      { label: '数据安全', value: '分槽 Keystore AES 加密 · 禁用系统备份' },
      { label: '联动机制', value: '无常驻后台的事件-规则-租约队列引擎' },
    ],
    highlights: [
      {
        badge: '配置副本',
        title: '集中管理供应商，同时保证各应用独立运行',
        detail:
          '统一维护 DeepSeek、Responses、Chat 与 Anthropic 兼容供应商；来源应用经授权拉取加密配置副本后直接连向上游，中枢停止或卸载也不会影响各应用正常使用。',
      },
      {
        badge: '六维画像',
        title: '跨应用去噪融合的「关于我」与防复活遗忘',
        detail:
          '汇聚语音助理、灵感闪现、知序、眠钟与快递助手授权提交的脱敏摘要与本人片段，按指纹去噪融合为六维画像并核验原文引文，支持随时修正与 tombstone 永久遗忘。',
      },
      {
        badge: '角色托管',
        title: 'Tavern V2/V3 角色卡统一管理与任务隔离',
        detail:
          '导入 JSON/PNG 角色卡并完整保留世界书与扩展字段，支持全局默认与按应用覆盖；任务型调用自动切换为 TASK_ONLY 模式，防止人设语气干扰结构化处理。',
      },
      {
        badge: '轻量联动',
        title: '显式授权的跨应用事件规则引擎',
        detail:
          '支持「入睡自动关闭语音助理」「快递更新/灵感/通知建议联动提醒」等规则，全部默认关闭且不运行常驻轮询或监听网络端口，由目标应用按需拉取幂等执行。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '能力发现与签名固定授权',
        detail:
          '接入应用经标准 Intent 发起连接，用户逐项批准细粒度 scope 后双向固定包名与 SHA-256 签名。',
      },
      {
        step: '02',
        title: '加密配置同步与用量可视化',
        detail:
          '目标应用拉取加密副本独立直连推理并按需上报脱敏用量，中枢以原生 Compose Canvas 呈现趋势图表。',
      },
      {
        step: '03',
        title: '多源画像抽取与引文核验',
        detail: '按内容指纹分批提取并融合各应用授权数据，关闭任意来源即刻撤下依赖该源的画像条目。',
      },
      {
        step: '04',
        title: 'Binder UID 鉴权与租约执行',
        detail:
          '事件由 Binder UID 验证来源后匹配规则写入持久队列，显式唤醒目标应用拉取执行并回传回执。',
      },
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Binder / ContentProvider IPC',
      'Android Keystore AES',
      'SHA-256 Signature Pinning',
      'Compose Canvas 原生图表',
    ],
    architecture: [
      {
        title: '从运行时代理演进为受控加密副本',
        detail:
          '早期运行时 IPC 代理存在单点耦合，新架构改为经授权将供应商配置加密同步至来源应用 Keystore，让各应用保留流式体验与独立工具执行器。',
      },
      {
        title: '零硬编码的能力清单自动发现',
        detail:
          '通过带版本的能力清单注册与发现协议接入新应用，同时维护现代 SDK 与 Kotlin 1.8 兼容构建，无需修改中枢白名单或重构数据库。',
      },
      {
        title: '租约状态机与唤醒负载隔离',
        detail:
          '操作队列采用 pending → leased → done/failed 状态机、30 秒租约重试与 10 分钟实时联动过期机制；唤醒广播绝不携带密钥或动作负载。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；作为云雀系列的可选协同中枢，所有联动规则与密钥导出默认关闭并需逐项显式确认。',
    related: ['voice', 'express', 'spark', 'notice', 'sleep'],
  },

  notice: {
    eyebrow: '免 Root 的系统通知治理工作台',
    motif: 'ledger',
    specs: [
      { label: '运行平台', value: 'Android 9.0+ · Jetpack Compose' },
      { label: '系统通道', value: 'Shizuku Shell 反射适配（免 Root）' },
      { label: '安全边界', value: '不申请通知读取权限 · 不触及正文' },
      { label: '扩展能力', value: '云雀 AI 建议 · 小米悬浮辅助 · GKD 联动' },
    ],
    highlights: [
      {
        badge: '双模治理',
        title: '「减少打扰 / 找回重要」一键预设与批量调整',
        detail:
          '首页预设轮播一键收拢营销推广、促销与互动通知且不误开已关通道；切换「找回重要」按真实通道名筛选物流、客服、日程与安全提醒，开启总开关强制二次确认。',
      },
      {
        badge: '回读可逆',
        title: '真实通道直写、写后回读与状态感知撤销',
        detail:
          '在 Shizuku 进程内反射对接系统通知服务而不硬编码 Binder 事务号，写前记录原级别、写后即时回读校验；撤销时逐项还原且拒绝覆盖已被外部修改的通道。',
      },
      {
        badge: '云雀顾问',
        title: '分批覆盖全量通道的 AI 通知分析',
        detail:
          '接入 DeepSeek Responses SSE，可理解近义通道名并分批分析全部已扫描通道（支持断点续传与超限拆批）；AI 仅输出经真实标识校验的勾选预览，绝不静默写入系统。',
      },
      {
        badge: '深度延伸',
        title: '小米悬浮/锁屏辅助与 GKD 本机规则联动',
        detail:
          '以仅限系统通知设置页的无障碍服务定位并回读小米悬浮与锁屏开关（无固定坐标）；并可直连本机 127.0.0.1 GKD 调试接口批量预览并可撤销地调整开屏/广告规则。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Shizuku 授权与全量通道扫描',
        detail:
          '连接免 Root 的 Shizuku 服务，扫描当前用户下全部应用的通知总开关、通道组与真实通道（含小米推送通道）。',
      },
      {
        step: '02',
        title: '预设、归类或云雀生成预览清单',
        detail: '通过轮播预设、同名分类、单应用面板或云雀 AI 分析生成逐项可读的变更勾选方案。',
      },
      {
        step: '03',
        title: '二次核对与逐项回读落盘',
        detail: '用户确认变更后先记录操作前原级别日志，再逐条写入系统并回读核验生效结果。',
      },
      {
        step: '04',
        title: '批次审计与安全反向撤销',
        detail: '每次调整独立留痕，随时可一键反向恢复原通知级别，并自动拦截已发生外部漂移的通道。',
      },
    ],
    techStack: [
      'Kotlin / Java',
      'Jetpack Compose',
      'Shizuku API & AIDL UserService',
      '受限 AccessibilityService',
      'DeepSeek Responses SSE',
      'Keystore AES-GCM & AtomicFile',
      'GKD Loopback HTTP API',
    ],
    architecture: [
      {
        title: '原生 Kotlin 端侧代理循环',
        detail:
          '不引入 Node 运行时即实现持久会话、闭合工具配对校验、上下文压力摘要压缩与中断补齐；所有通道名与描述均作为不可信数据隔离，不视为提示指令。',
      },
      {
        title: '跨版本免事务号硬编码的反射引擎',
        detail:
          '通过反射定位系统通知服务接口并校验包名与 UID，避免 Android 大版本升级或 OEM 定制导致的 Binder 事务号偏移崩溃，并配套双样本包做设备级回归验证。',
      },
      {
        title: '零正文接触与强预览隔离边界',
        detail:
          '全流程不申请 NotificationListenerService，彻底无法读取通知内容；AI 提案层与系统执行层物理隔离，任何改动必须经由用户显式勾选确认。',
      },
    ],
    usageNote:
      '需配合免 Root 的 Shizuku 使用（重启后需重新激活），小米悬浮/锁屏辅助与 GKD 本机联动均为按需开启；支持接入云雀中枢同步配置并在建议就绪时提醒。',
    related: ['skylark', 'express', 'codec', 'update'],
  },

  sleep: {
    eyebrow: '入睡即触发的自适应睡眠闹钟',
    motif: 'mist',
    specs: [
      { label: '触发链路', value: '手环勿扰同步 + AlarmManager 精确闹钟' },
      { label: '校准来源', value: 'Health Connect + 可选小米健康云' },
      { label: '作息辅助', value: 'WakeUp ICS 课表 + 90 分钟周期对齐' },
      { label: '界面风格', value: 'Jetpack Compose 夜/晨双主题' },
    ],
    highlights: [
      {
        badge: '无感触发',
        title: '入睡自动排闹钟与多重防误判守卫',
        detail:
          '监听手环检测入睡后同步的勿扰状态（配静态广播防杀兜底），自动按夜间/小睡窗口排定闹钟；同时过滤系统时钟就寝模式、亮屏交互与同段睡眠去重，杜绝误触发。',
      },
      {
        badge: '精准校准',
        title: '真实入睡时刻前移校准与穿透勿扰响铃',
        detail:
          '拉取 Health Connect 与可选小米健康云的睡眠阶段（深睡/浅睡/REM）前移校准真实入睡点；响铃走 setBypassDnd 独立频道与前台音频服务双兜底，锁屏全屏可操作。',
      },
      {
        badge: '课表作息',
        title: 'WakeUp 课表倒推与 90 分钟睡眠周期对齐',
        detail:
          '导入 .ics 课表自动按次日最早课倒推建议上床时间，在 ±30 分钟窗口内对齐 90 分钟睡眠周期并监测作息漂移；支持按起床日分星期设定不同夜睡时长。',
      },
      {
        badge: '自然语言',
        title: '「云雀」睡眠管家与口语自定义计时',
        detail:
          '内置 12 工具 Facade 接入 DeepSeek Responses API，直接说「午睡两小时再叫我」即刻启动计时，并能结合近 7 天睡眠明细与课表给出作息复盘。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '一键配齐权限与双守卫监听',
        detail:
          '引导页检测到 Shizuku 可一键配齐 6 项系统权限，前台服务与静态广播共同守护勿扰与磁贴触发。',
      },
      {
        step: '02',
        title: '防误判过滤与闹钟排程',
        detail:
          '校验非系统就寝模式、非亮屏交互且非同段重复后，按起床日规则写入系统级 AlarmManager.setAlarmClock。',
      },
      {
        step: '03',
        title: '延迟校准与早醒温柔保护',
        detail:
          '睡眠记录同步到达后自动前移校准闹钟时间；提前醒来时默认先发一键取消提醒，也可启用宽限期自动取消。',
      },
      {
        step: '04',
        title: '穿透勿扰响铃与生态联动',
        detail:
          '到点拉起全屏响铃界面，并将真实入睡/醒来事件广播给云雀中枢，联动私人助理自动停麦与恢复。',
      },
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'AlarmManager.setAlarmClock',
      'Health Connect Client',
      'Shizuku 一键授权器',
      'Jetpack DataStore',
      'DeepSeek Responses 12-Tool Facade',
    ],
    architecture: [
      {
        title: '单一事实源状态机与 400+ 纯函数单测',
        detail:
          'AppRepository 统一持有 IDLE / ARMED / RINGING 三态并持久化至 DataStore，AlarmMath 保持纯函数覆盖 400+ JVM 单测，配合开机/改时广播与 90 秒漏响兜底确保高可靠。',
      },
      {
        title: '分层降级与网关解耦设计',
        detail:
          '通过 AppGraph 隔离系统硬件依赖；面对不同手环与云端接口波动，确立「勿扰实时触发 + 健康数据校准 + 快捷磁贴手动兜底」三层链路，云端不可用不影响闹钟主流程。',
      },
      {
        title: '缓存友好的 12 工具统一入口',
        detail:
          '全部 AI 能力经 SleepChimeFacade 返回结构化 JSON，指令与工具声明逐字节固定、日期置于消息尾部，兼顾极快响应与低成本。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；自动入睡触发依赖手环/运动健康勿扰同步并建议关闭系统时钟「就寝模式」，支持 Shizuku 一键配齐 6 项必要权限并与云雀中枢联动。',
    related: ['skylark', 'voice', 'awake', 'notice'],
  },
}
