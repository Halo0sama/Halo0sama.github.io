import type { ProjectDetail } from './types'

export const labDetails: Record<string, ProjectDetail> = {
  aitank: {
    eyebrow: '会复盘写代码进化的大模型迷宫对战',
    motif: 'radar',
    specs: [
      { label: '对局模式', value: '单人挑战 / 双人合作 / 同屏 PvP / 弹道擂台' },
      { label: '武器道具', value: '10 种特殊武器 + 5 发在途反弹弹槽' },
      { label: '进化核心', value: '赛后读战报改写 5 类本地可执行策略' },
      { label: '公平约束', value: '严格同速 100 px/s · 40ms Worker 沙盒' },
    ],
    highlights: [
      {
        badge: '自写策略代码',
        title: '每局读战报复盘，直接迭代 5 类本地策略程序',
        detail:
          '赛后大模型读取完整战报与逐发弹道证据，通过 set_algo、set_code、set_predictor、set_reflex 与 set_gunnery 改写战术、预测器、避弹与火控代码并持久保存，下局立刻投入实战。',
      },
      {
        badge: '沙盒与回放验真',
        title: '零主页面权限 Worker + 物理回放安全审查',
        detail:
          'AI 自写代码隔离在 40 ms 超时熔断的独立 Web Worker 中执行；自写避弹程序须先通过空地、窄道与贴身来弹物理回放检查，危险指令由本地反射层否决。',
      },
      {
        badge: '公平竞技',
        title: '同速物理无外挂，支持四档难度与省 Token 模式',
        detail:
          '即便极限档也与玩家严格共享 100 px/s 车速与 180°/s 转向速度；开启省 Token 模式可复用已学本地策略，典型对局上下文字符量约降 44%。',
      },
      {
        badge: '弹道与街机影音',
        title: '10 种道具、26 组街机音效与可录屏弹道擂台',
        detail:
          '涵盖激光、双管炮、霰弹、追踪/遥控导弹、隐形地雷、反弹护盾、加特林、破片弹与穿墙死亡射线；内置 12 路并发 Web Audio 音效与支持导出 16:9 / 9:16 视频的弹道擂台。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '生成随机连通迷宫开局',
        detail:
          '按桌面（11×7）或触屏（7×8）生成随机连通迷宫，支持单人、双人合作或免 API 双人 PvP。',
      },
      {
        step: '02',
        title: 'SSE 流式指挥与本地实时仲裁',
        detail:
          '大模型流式输出战术意图，本地引擎同步执行寻路、10 Hz 运动预测、3.6 秒威胁预演与贴身避弹。',
      },
      {
        step: '03',
        title: '归档逐发弹道战报并触发复盘',
        detail: '统计控制者归属、堵塞与射角命中证据，按难度逐局或阶段复盘并产出新版策略代码。',
      },
      {
        step: '04',
        title: '下局验证胜率与导出学习档案',
        detail: '在设置页查看各版策略源码与近期胜率对照，随时导出不含密钥的学习档案。',
      },
    ],
    techStack: [
      'HTML5 Canvas 2D',
      'Vanilla JavaScript (Zero Framework)',
      'Web Worker Sandbox (40ms Guard)',
      'Web Audio API (26 CC0 SFX)',
      'Anthropic-Compatible SSE',
      'Kotlin & Jetpack Compose (Android)',
    ],
    architecture: [
      {
        title: '决策、物理与沙盒清晰分层',
        detail:
          'ai-core.js 负责流式解析与策略校验，ai-programs.js + ai-sandbox.html 将模型生成代码彻底隔离于零 DOM 权限 Worker，ai-dodge / ai-ammo / weapons 共享弹道物理与安全兜底。',
      },
      {
        title: '声明式技能注册与离线音效配方',
        detail:
          'skill-registry.js 统一注册 10 种武器生命周期、危险预演与 AI 提示说明；26 组约 109 KiB 轻街机采样由 Python 配方离线混音构建。',
      },
      {
        title: '零真额消耗的 Playwright 自动化验证',
        detail:
          '配套协议单测与本地模拟 API 的 Playwright 端到端测试，可稳定回归对战物理、沙盒超时与复盘写码闭环。',
      },
    ],
    editions: [
      {
        name: 'Web 版（主力维护 · v1.1.0）',
        status: '已公开 · GitHub',
        detail:
          '纯原生 Canvas 零依赖，含单人/双人合作/PvP、10 种武器、五档画质、音效、弹道擂台与 macOS 一键封装脚本。',
      },
      {
        name: 'Android 版（Kotlin + Compose）',
        status: '源码保留 · GitHub',
        detail: '保留迷宫坦克与 AI 对战核心玩法，内置 adb 广播调试 CLI 支持查询局态与记忆管理。',
      },
    ],
    usageNote:
      '双人同屏 PvP 与弹道擂台无需任何 API Key 开箱即玩；人机对战需填入 Anthropic 兼容接口密钥（默认仅保留于当前会话）。',
    related: ['tankv3', 'sandlab', 'lyric', 'memorie'],
  },

  tankv3: {
    eyebrow: '双层 AI 指挥的四阵营据点战争推演与制播平台',
    motif: 'radar',
    specs: [
      { label: '战场规模', value: '2,016×2,016 · 25 据点 · 3 张对称战区图' },
      { label: '阵营编制', value: '青/橙/紫/绿四队 · 随战局自动扩编至 20 车' },
      { label: '多厂商接入', value: '12 家模型厂商 × 4 种原生协议 + 1M 缓存' },
      { label: '制播管线', value: '1080p 实时观战 · LLM+TTS 解说 · 4K60 导出' },
    ],
    highlights: [
      {
        badge: '四阵营据点博弈',
        title: '25 座互联据点、补给网络与三阶段节奏升级',
        detail:
          '围绕总部、车场、兵站、外廊、转运站、关口与中央中枢构建真实补给线：连通总部才持续产车，断供即阻断进攻资格；4/8/12 分钟依次升级至全面战争与 ×1.45 超速决战。',
      },
      {
        badge: '双层指挥架构',
        title: '大模型战区指挥官 × 零 Token 消耗 24 Hz 程序将军',
        detail:
          '顶层指挥官按事件紧急度异步唤醒，下达夺点、绕行、破袭、护送及最多 12 条 when/order 条件分支指令；底层程序将军每秒 24 步独立处理寻路、2.15 秒来弹避让与迟到任务交接。',
      },
      {
        badge: '12 厂商混战',
        title: '跨协议多模型同台对抗 + 多模态俯视看图',
        detail:
          '完整兼容 DeepSeek、OpenAI、Anthropic、Gemini、xAI、Qwen、Kimi、GLM、MiniMax、OpenRouter 与 Ollama，支持无头渲染实时势力分区俯视图喂给多模态模型，配合 1M 上下文精简与 KV 缓存支撑长局。',
      },
      {
        badge: '赛事全链路制播',
        title: '实时 AI 语音解说 + 一键导出 4K60 导播回放',
        detail:
          '内置实时推理解说与 24 kHz TTS 语音播报（自动压低战场音效），支持自动追焦导播、多核本地批量筛选高光局，并一键导出含双音轨的 MotionHarness Studio 4K60 工程。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '编排四队阵容与对称战区地图',
        detail: '选定十字要塞、钢铁环城或弹道迷城，为青/橙/紫/绿四队指派不同模型或本地程序指挥官。',
      },
      {
        step: '02',
        title: '异步战区指挥与 24 Hz 本地执行',
        detail:
          '程序将军实时机动、抢点与 2.15 秒弹道避弹，战损、断供与总部险情经分层信箱唤醒大模型调整方略。',
      },
      {
        step: '03',
        title: '多模态看图复核与长局上下文维护',
        detail:
          '指挥官可随时调取实时势力分区俯视图；服务端自动裁剪旧轮观测并在压力线停表摘要保鲜上下文。',
      },
      {
        step: '04',
        title: '实时解说观战与 4K60 导播渲染',
        detail:
          '在 1080p 观战台切换导播/全图镜头收听语音解说，赛后查看完整回执战报或导出 4K60 有声视频。',
      },
    ],
    techStack: [
      'Node.js 24Hz Headless Simulation & SSE',
      'HTML5 Canvas 2D (1920×1080 Broadcast)',
      '12-Provider × 4-Protocol LLM Harness',
      '1M Context Compaction & KV-Cache',
      'Web Audio Auto-Ducking & 24kHz TTS',
      'MotionHarness Studio 4K60 Export',
    ],
    architecture: [
      {
        title: '无 UI 模拟核心、情报分区与指令二次授权',
        detail:
          'engine / combat / orders / unit-general 构成纯逻辑引擎；intel 按最近据点划分唯一势力分区并计算 0/1/2 跳敌情；authority 对迟到或失效指令在到达时二次校验并做替补车交接。',
      },
      {
        title: '面向超长对局的分阵营上下文与缓存工程',
        detail:
          '四队会话独立记录日志，在 1M 窗口与 256k 输出预留下执行旧观测精简与 727k 压力线停表摘要，兼顾长局战略记忆与前缀缓存命中率。',
      },
      {
        title: '实机、离线等待与多核批推三模同源',
        detail:
          '实时直播、等待模型答复的离线推演与基于种子并行筛选高光局的批量引擎共享同一规则与回放指纹，确保赛事可复现与可导播重制。',
      },
    ],
    editions: [
      {
        name: 'V3 实时推演与制播平台（当前主力）',
        status: '本地私有 · 不开源',
        detail:
          '3 张 25 据点对称地图、12 家多厂商双层指挥、实时 LLM+TTS 解说与 MotionHarness 4K60 导出。',
      },
      {
        name: 'V1 地块铺色 / V2 初代据点战争',
        status: '历史演进存档',
        detail:
          '独立留存前期地块补给线与初代 25 据点征服原型，见证从 1v1 迷宫到四阵营大战的完整演进。',
      },
    ],
    usageNote:
      '本机独立展示项目（不会开源）；支持四队纯本地程序零成本演练与多核批量筛选，云端模型指挥与语音解说需本机配置对应接口密钥。',
    related: ['aitank', 'sandlab', 'iterator', 'tallworld'],
  },

  sandlab: {
    eyebrow: '零依赖、帧级确定性的 12 材料落沙物理实验室',
    motif: 'blueprint',
    specs: [
      { label: '网格规模', value: '640 × 400（256,000 格 Uint8Array）· 60 Hz' },
      { label: '材料与规则', value: '12 种材料 · 24 条显式密度/燃烧/相变规则' },
      { label: '预设场景', value: '三格交互实验台 + 沙漏/火山/雨林/冰与火/油海' },
      { label: '实测帧率', value: '5 万活跃格重场景稳定 60.2 FPS（0.74 ms/帧）' },
    ],
    highlights: [
      {
        badge: '12 材料互作用',
        title: '密度分层、相变循环与生态反应一表驱动',
        detail:
          '涵盖沙、水、石、木、火、烟、蒸汽、岩浆、冰、油、植物与灰烬：沙穿水缓沉、油自水底上浮分层、水灭火生蒸汽升空冷凝成雨、岩浆遇水淬火结石、植物饮水生长，全部规则显式声明。',
      },
      {
        badge: '帧级确定性',
        title: '每帧重播种 + 位置哈希，批量与单步哈希全等',
        detail:
          '采用 Mulberry32 每帧重播种、纯位置哈希派生火烟寿命、行内左右交替扫描与粉体 4 帧静置冻结，经 5 组 FNV-1a 双 32 位哈希对拍验证 step(120) ≡ step(1)×120 比特级一致。',
      },
      {
        badge: '纯 TypedArray',
        title: '零框架零构建，ImageData 像素直写稳跑 60 FPS',
        detail:
          '5 张同尺寸 Uint8Array 与 Uint32Array 直接写入像素缓冲，配合火焰 8 级寿命色阶与热源侧融冰优化，将 5 万活跃格「冰与火」场景从 24 FPS 拉升至 60.2 FPS。',
      },
      {
        badge: '工坊实验台',
        title: '三格引导实验、逐帧单步、精准撤回与键盘支持',
        detail:
          '开屏自带 A（苗床浇水）/ B（冷却池淬火）/ C（开闸放沙）快捷实验，提供 1–20 半径插值笔刷、1×/3× 倍速、单步 ▶|、完整快照撤回、键盘移笔与移动端适配。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '进入三格实验台或 5 大戏剧预设',
        detail: '一键触发浇水、淬火与开闸实验，或切换沙漏、火山喷发、雨林、冰与火与油海燃火场景。',
      },
      {
        step: '02',
        title: '自由选用 12 种材料涂布与擦除',
        detail: '从带 8×8 微缩纹理的器材架选材，调节笔刷半径左键插值涂布、右键速擦或键盘精控下笔。',
      },
      {
        step: '03',
        title: '暂停单步、倍速快进与精准撤回',
        detail: '随时逐帧单步观察淬火与凝结瞬间，切 3× 倍速追踪长期演化，或撤回至上一操作快照。',
      },
      {
        step: '04',
        title: '实时观测全场材料颗粒计数',
        detail: '底栏 10 Hz 节流展示当前帧号、FPS 与各材料实时格子数，自动记忆画刷与速度偏好。',
      },
    ],
    techStack: [
      'Vanilla HTML5 / CSS3 / JavaScript',
      'Canvas 2D ImageData + Uint32Array',
      'TypedArray Cellular Automata (640×400)',
      'Mulberry32 PRNG & FNV-1a Dual-32 Hash',
      'Playwright E2E (39/39 Assertions)',
    ],
    architecture: [
      {
        title: '纯数据表驱动与引擎解耦',
        detail:
          'materials.js 集中声明 12 种材料的密度、分散度、可燃性与 24 条互作用规则，engine.js 严格按表执行无隐式硬编码，方便随时扩展新材料与新反应。',
      },
      {
        title: '静置冻结与 40° 自然休止角收敛',
        detail:
          '连续 4 帧未移动的粉体自动置静置位冻结（下方支撑消失立即解冻），消除边缘抖动并令沙堆自然稳定在约 40° 物理休止角。',
      },
      {
        title: '热源侧裁剪实现 2.5× 帧率跃升',
        detail:
          '将融冰判定从海量冰块的 8 邻扫描反转至稀疏火/岩浆热源侧触发，并把岩浆反应收敛至 4 邻，令重场景稳定满帧运行。',
      },
    ],
    usageNote:
      '本机纯前端单页物理沙盒（尚未公开发布仓库）；零外部请求与零构建依赖，任意静态服务器即可离线运行。',
    related: ['aitank', 'tankv3', 'iterator', 'liquid'],
  },

  iterator: {
    eyebrow: '8,001 格高《雨世界》五块卵石超巨构与程序化引擎',
    motif: 'radar',
    specs: [
      { label: '巨构总高', value: '8,001 格（Y = -4032 .. +3968 · 6 大垂直分区）' },
      { label: '配套环境', value: 'Minecraft 26.3 + TallWorld + Voxy 0.2.20' },
      { label: '生成引擎', value: '纯 C / Python 直写 Anvil 区块 + 光线步进渲染' },
      { label: '地标细节', value: '8 巨腿 · 悬垂腐化菌 · 132 塔远古都市 · 尖塔' },
    ],
    highlights: [
      {
        badge: '六层垂直分区',
        title: '从深渊冷却海一路攀升至 Y = +3968 平流层信标',
        detail:
          '完整还原 6 大垂直生态带：552m 深渊海床与防波堤、2,312m 八根擎天巨腿与跨腿空腹桁架、568m 悬垂体与东南腐化菌、2,624m 装甲罐体与西侧高墙、1,472m 远古都市及 1,568m 通讯尖塔。',
      },
      {
        badge: '远古都市细节',
        title: '132 座四类高塔、28 面业力霓虹屏与发辫之屋',
        detail:
          '罐顶远古都市内置 132 座中空高塔、7 条干道峡谷、34 座高架天桥、第十二议会柱「发辫之屋」、补贴大厅与东望阶梯塔；西墙保留攀登廊道与外挑通讯悬臂。',
      },
      {
        badge: 'C/Python 直写',
        title: '零游戏客户端依赖的程序化体素引擎与光线步进审图',
        detail:
          '由纯 C / Python 直接按区域生成 Anvil .mca 区块并打包可玩存档，配套离线光线步进渲染器提前输出正面全景、西墙、悬垂体、远古都市与剪影等 9 组高清审视图。',
      },
      {
        badge: 'Voxy 万格远眺',
        title: '专为 12,000+ 格超远视距 LOD 与光影打磨',
        detail:
          '在西南侧 6,580 格云海之上预设远古观景神龛一眼尽收 8,001 格全貌；给出针对 508 层高密度区块的 Voxy 200,000 节点上限调优与 ComplementaryUnbound 光影配置指南。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '建筑规范建模与六大垂直分区编排',
        detail:
          '在 DESIGN.md 冻结海床、巨腿、悬垂体、罐体高墙、远古都市与通讯尖塔的全部空间坐标与材质色板。',
      },
      {
        step: '02',
        title: '纯 C / Python 直写 Anvil 存档与光线步进验图',
        detail:
          '流式写入 8,001 格高的 Minecraft 26.3 区域文件，并离线光线步进渲染 9 组关键机位复核剪影与细部。',
      },
      {
        step: '03',
        title: '搭配 TallWorld 破高模组载入存档',
        detail:
          '在 Minecraft 26.3 (Fabric, Java 25+) 放入 TallWorld-MC26.3、Voxy 与 Sodium，解压预构建存档进入神龛出生点。',
      },
      {
        step: '04',
        title: '一键 /voxy import 建立全图超远 LOD',
        detail:
          '按推荐参数导入全图 LOD 后关闭实时采集，即可在 5–7 原版视距下丝滑穿云巡游整座五块卵石巨构。',
      },
    ],
    techStack: [
      'C & Python Procedural Voxel Engine',
      'Direct-to-Anvil (.mca) World Writer',
      'Offline Raymarched Renderer',
      'Minecraft 26.3 (Fabric / Java 25+)',
      'TallWorld-MC26.3 & Voxy 0.2.20',
      'Sodium & Iris ComplementaryUnbound',
    ],
    architecture: [
      {
        title: '精准对齐 TallWorld 与 Voxy 纵轴安全区',
        detail:
          '将 8,001 格巨构锚定于 Y = -4032 .. +3968，严丝合缝落入 TallWorld 默认 [-4064, +4063] 与 Voxy 8-bit WorldSection 原生纵轴范围内，无需修改 Voxy 源码即可直出万格远景。',
      },
      {
        title: '离线光线步进渲染前置视觉质检',
        detail:
          '在进游戏建库前即可从体素场直接渲染宽幅立面、西侧高墙、腐化菌与建筑剪影，把大型结构比例调试周期从数小时缩短至分钟级。',
      },
      {
        title: '高密度 508-Section 区块的流畅游玩工程指南',
        detail:
          '定量测算 8,128 格世界每列 16 层 Voxy 顶层节点的内存边界，明确给出 section_render_distance ≤ 56、原版视距 5–7 与关闭洞穴雾闪烁的完整实机调优方案。',
      },
    ],
    usageNote:
      '已在 GitHub 开源（Halo0sama/RainWorld-FivePebbles-MC），Releases 提供预构建可玩存档，需搭配同作者的 TallWorld-MC26.3、Voxy 与 Sodium 运行。',
    related: ['tallworld', 'lyric', 'tankv3', 'sandlab'],
  },

  tallworld: {
    eyebrow: 'Minecraft 26.3 单模组零数据包 8,128 格破高',
    motif: 'blueprint',
    specs: [
      { label: '支持版本', value: 'Minecraft 26.3 (Fabric Loader ≥0.16 · Java 25+)' },
      { label: '解锁高度', value: '默认 Y ∈ [-4064, +4063]（8,128 格 · 上限 65,504）' },
      { label: '核心补丁', value: 'TallWorldMixinPlugin 4 处定向 Mixin + ASM' },
      { label: '生态兼容', value: '零侵入兼容原版 Voxy、Sodium 与 Iris' },
    ],
    highlights: [
      {
        badge: '单模组即用',
        title: '零数据包覆盖原版主世界高度，装完即生效',
        detail:
          '放入 mods 目录启动即可自动把原版主世界（-64..319）扩展至 8,128 格（508 个 Section），通过 config/tallworld.properties 自由配置，无需为每个存档手写数据包。',
      },
      {
        badge: '四点精准修补',
        title: '一次性打通坐标位宽、维度、区块段与网络包四道墙',
        detail:
          '定向修补 BlockPos（24/16/24 位宽至 ±32,751）、DimensionType 构造拦截、SerializableChunkData（Section Y 升级 TAG_SHORT）及单区块网络包上限（2 MiB → 32 MiB）。',
      },
      {
        badge: '原生对齐 Voxy',
        title: '零侵入保留 Voxy / Sodium / Iris 原版字节码',
        detail:
          '默认纵轴 [-4064, +4063] 精准对齐原版 Voxy 8-bit WorldSection [-4096, +4095] 并在两端各留 32 格安全保护带，不改第三方模组一行代码即可实现万格远景渲染。',
      },
      {
        badge: '极简零臃肿',
        title: 'MIT 开源轻量构建，单条脚本即可从源码编译',
        detail:
          '利用 MC 26.3 去混淆与 Java 25+ 特性，无需沉重兼容层即可清晰审计 4 处补丁，源码直接附带 build.ps1 编译脚本与与 Voxy 联用的节点容量防崩说明。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '放入 Fabric 26.3 的 mods 目录',
        detail: '下载 tallworld-1.0.0+mc26.3.jar 放进 .minecraft/mods/，搭配 Java 25+ 启动游戏。',
      },
      {
        step: '02',
        title: '自动生成并按需调整配置文件',
        detail:
          '首次启动生成 config/tallworld.properties，可按 16 的倍数微调 overworld_min_y 与 overworld_height。',
      },
      {
        step: '03',
        title: '类加载期执行 4 处定向 ASM 补丁',
        detail:
          'TallWorldMixinPlugin 自动完成坐标位宽、维度高度、TAG_SHORT 区块段与 32 MiB 网络包上限解锁。',
      },
      {
        step: '04',
        title: '搭配 Voxy 与迭代器巨构开箱畅游',
        detail:
          '将 Voxy 的 section_render_distance 控制在 ≤56（推荐 24–32），即可零冲突加载 8,001 格五块卵石巨构。',
      },
    ],
    techStack: [
      'Java 25+',
      'Fabric Loader & Mixin',
      'ASM Bytecode Transformation',
      'Minecraft 26.3 Unobfuscated',
      'Anvil TAG_SHORT Section Storage',
      'Voxy / Sodium / Iris Zero-Touch Compat',
    ],
    architecture: [
      {
        title: 'BlockPos 24/16/24 位宽重构与维度拦截',
        detail:
          '将 BlockPos 的 PACKED_HORIZONTAL_LENGTH 调整为 24，为 Y 轴腾出完整 16 位有符号空间（[-32752, +32751]），根治超高坐标回绕导致的天光引擎崩服；同时在 DimensionType.<init> 动态替换默认主世界参数。',
      },
      {
        title: '突破区块盘面与网络同步双重瓶颈',
        detail:
          '把 SerializableChunkData 的 Section Y 读写从 TAG_BYTE 扩至 TAG_SHORT 以突破 ±127 段上限，并同步将 ClientboundLevelChunkPacketData 单包上限由 2 MiB 提至 32 MiB，保障 508 层高密度区块顺畅同步。',
      },
      {
        title: '面向 Voxy 200,000 顶层节点上限的工程对齐',
        detail:
          '在 8,128 格高度下每水平列包含 16 层 Voxy 顶层节点（原版仅 2 层）；通过默认区间留边与清晰文档约束渲染距离，实现零修改原版 Voxy 的稳定运行。',
      },
    ],
    usageNote:
      '已在 GitHub 以 MIT 协议开源（Halo0sama/TallWorld-MC26.3）；需要 Minecraft 26.3、Fabric Loader ≥0.16 与 Java 25+，配套 8,001 格示例地图为「迭代器」。',
    related: ['iterator', 'lyric', 'aitank', 'sandlab'],
  },

  mist: {
    eyebrow: '单文件离线水波擦雾网页翻译器',
    motif: 'mist',
    specs: [
      { label: '交付形态', value: '单个独立 index.html（约 1.18 MB · 零后端）' },
      { label: '视觉引擎', value: '双 Canvas 实时水波高度场 + 可擦玻璃雾层' },
      { label: '配置解析', value: '一键导入 TOML / JSON / .env / 纯文本' },
      { label: '在线体验', value: 'GitHub Pages 公开可访问 · 纯本地存储' },
    ],
    highlights: [
      {
        badge: '单文件即开',
        title: '内嵌样式、脚本与双主题 4K 背景，离线即用',
        detail:
          '无需构建步骤、无需后端服务或安装任何客户端，所有视觉资源与交互逻辑全部打包进单个 HTML 文件，双击本地浏览器或直接访问在线版即可使用。',
      },
      {
        badge: '雨雾交互场',
        title: '拨水涟漪、按住擦雾与实时环境滑条',
        detail:
          '鼠标拖拽可在背景水面激起涟漪并擦拭覆盖全页的玻璃雾气，右上角温度计式滑条实时调节画质、雨量、雾气浓度与笔刷大小，雨雾归零自动停帧省电。',
      },
      {
        badge: '流式互译',
        title: '自动识别语向、流式译出与任意目标语种',
        detail:
          '键入原文防抖触发流式翻译，默认中英双向互译并支持自定义任意目标语言；若流式通道受限自动降级至标准非流式请求，提供中英双语界面。',
      },
      {
        badge: '一键导配',
        title: '兼容多格式配置文件识别与快照迁移',
        detail:
          '直接粘贴或导入 TOML、JSON、.env 或纯文本配置自动提取接口地址、模型名与密钥，支持跨设备快照导入导出，数据只留存在当前浏览器 localStorage。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '访问在线页或打开本地单文件',
        detail: '直接进入 GitHub Pages 在线版，或下载单个 index.html 离线打开。',
      },
      {
        step: '02',
        title: '自动导入或填写模型接口',
        detail: '导入已有 TOML / JSON / .env 配置或手动填写端点与模型，配置纯本地保存。',
      },
      {
        step: '03',
        title: '输入即流式译出并双语对照',
        detail: '自动检测源语言并逐字流式呈现译文，左右留白安静阅读。',
      },
      {
        step: '04',
        title: '自由切换双主题与雨雾氛围',
        detail: '在深蓝 Internal 与浅色 Infernal 主题间切换，调节雨丝、涟漪与擦雾笔刷。',
      },
    ],
    techStack: [
      'Single-File HTML5',
      'HTML5 Canvas 2D (Float32Array 波场)',
      'Vanilla JavaScript & CSS Variables',
      'Fetch ReadableStream',
      'localStorage Config Snapshot',
    ],
    architecture: [
      {
        title: '双层独立 Canvas 水波与擦雾管线',
        detail:
          '#water-canvas 用双缓冲 Float32Array 高度场模拟二维水波扩散与拖拽扰动；#fog-canvas 独立维护可擦雾气遮罩，并在雨雾归零时自动停帧以节省笔记本功耗。',
      },
      {
        title: '通用配置提取与双接口格式兼容',
        detail:
          '内置正则与递归 JSON 提取器兼容多种常见 CLI 配置格式；请求层自动识别 /responses 与 Chat Completions 接口，流式解析异常时无缝回落普通 JSON。',
      },
      {
        title: '完整内联离线化与清晰授权标注',
        detail:
          '视觉灵感与双主题背景改编自 Sui — Internal Beyond（CC BY-NC-SA 4.0），内联打包保证无网环境下界面与动效完整呈现。',
      },
    ],
    usageNote:
      '已部署于 GitHub Pages（可直接点击「打开网页版」体验），也可下载单文件离线打开；实际翻译需配置支持浏览器跨域请求的模型 API。',
    related: ['glass', 'liquid', 'sandlab', 'sleep'],
  },

  lyric: {
    eyebrow: '方块世界里的音频指纹与双语歌词 HUD',
    motif: 'radar',
    specs: [
      { label: '目标版本', value: 'Minecraft Forge 1.20.1 (47.x) · Java 17' },
      { label: '四级识别', value: '曲目映射 → 文件名 → AcoustID → ACRCloud' },
      { label: '歌词呈现', value: '网易云 / 酷我实时双语 LRC + 纯音乐卡片' },
      { label: '开源协议', value: 'v1.2.0 · GPL-3.0 开源客户端模组' },
    ],
    highlights: [
      {
        badge: '四级克制识别',
        title: '从本地映射到声学指纹，不确定绝不瞎猜',
        detail:
          '依次尝试整合包曲目表、文件名解析、免费无限量的 AcoustID / Chromaprint 音频指纹与可选 ACRCloud 识别；命中不了便安静隐去，绝不乱显错误歌词。',
      },
      {
        badge: '实时双语 LRC',
        title: '人声同步双语滚动，纯音乐展示精炼曲卡',
        detail:
          '有人声的音乐在屏幕角落实时同步原文与中文翻译歌词，纯音乐则以柔和的曲名与艺术家卡片呈现，主菜单与世界内全程可用。',
      },
      {
        badge: '原版质感移植',
        title: '将 MC 1.21.6 官方音乐提示条带回 1.20.1',
        detail:
          '忠实复刻官方音乐 HUD 的「滑入 1s → 停留 5s → 滑出 1s」动画节奏，并在不干扰建造、战斗与视野的前提下扩展同步歌词层。',
      },
      {
        badge: '纠错与整合包',
        title: '一键错配上报跳过与 JSON 曲目表支持',
        detail:
          '遇到错配可通过 /lyricreport 或配置开关上报并在下次播放自动顺延候选；整合包作者可附带 config/lyrichud_tracks.json 实现零配置精准识别。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Mixin 非侵入截获背景音乐播放',
        detail: 'SoundManagerMixin 仅监听 SoundSource.MUSIC 通道，捕获资源定位符与 .ogg 路径。',
      },
      {
        step: '02',
        title: '四级识别与双语歌词抓取',
        detail:
          '优先查本地映射与错配黑名单，按需调用内置 fpcalc 提取指纹并拉取网易云/酷我双语 LRC。',
      },
      {
        step: '03',
        title: '四态动画状态机同步渲染 HUD',
        detail: 'LyricRenderer 按播放时钟刷新当前歌词行并驱动平滑滑入/滑出，切换存档自动清空。',
      },
      {
        step: '04',
        title: '反馈纠错持久化避坑',
        detail: '执行 /lyricreport 即可把错配记录写入 LyricReportStore，下次播放自动跳过。',
      },
    ],
    techStack: [
      'Java 17',
      'Minecraft Forge 1.20.1',
      'SpongePowered Mixin',
      'Chromaprint (fpcalc) / AcoustID',
      'ACRCloud API (Optional)',
      'ForgeGradle',
    ],
    architecture: [
      {
        title: '精准过滤音乐通道的轻量 Mixin 钩子',
        detail:
          'SoundManagerMixin 直接注入 SoundManager 播放点且只拦截音乐通道，不影响游戏内高频环境音与方块音效的帧率表现。',
      },
      {
        title: '内置 fpcalc 离线指纹与模块解耦',
        detail:
          '模组内置跨平台 fpcalc 工具离线提取音频指纹，由 VanillaTrackMap、LyricFetcher、LyricTranslator 与 LyricReportStore 分工处理识别、译文合并与错配持久化。',
      },
      {
        title: '边界安全的纯客户端渲染状态机',
        detail:
          'LyricRenderer 维护 HIDDEN / IN / SHOWING / OUT 四态并在主菜单与世界切换边缘自动重置，杜绝跨存档残留旧歌词。',
      },
    ],
    usageNote:
      '将发布的 JAR 放入 Minecraft Forge 1.20.1 的 mods/ 目录即可运行；ACRCloud 密钥为可选项，不配置也可直接使用文件名解析与 AcoustID 免费指纹识别。',
    related: ['iterator', 'tallworld', 'purelisten', 'memorie'],
  },

  memorie: {
    eyebrow: '让桌面游戏番茄钟跟随 AI 编程助手上下班',
    motif: 'radar',
    specs: [
      { label: '联动游戏', value: 'Memory of Memorie (BepInEx Bridge)' },
      { label: '支持助手', value: 'Hana / Codex / Claude Code / OpenCode' },
      { label: '通信接口', value: '127.0.0.1:29461 本地 HTTP 桥接' },
      { label: '防抖机制', value: '2 秒启动防抖 · 5 秒空闲自动冷却' },
    ],
    highlights: [
      {
        badge: '双轨同步',
        title: 'EventBus 自动感知 + Skill 指令双轨兜底',
        detail:
          '监听 Agent 会话与模型调用事件自动启停游戏内番茄钟，同时暴露显式 Skill 工具指令，即便事件总线不可用也能稳定联动。',
      },
      {
        badge: '防抖稳态',
        title: '2 秒启动防抖与 5 秒空闲冷却防反复起坐',
        detail:
          '针对多轮工具调用与短促思考内置 2000 ms 启动防抖与 5000 ms 无活动冷却，保证陪伴角色流畅进入专注与休息动画，不因瞬时停顿反复切换。',
      },
      {
        badge: '多助手打通',
        title: '一套本地桥接协议兼容主流终端 AI 助手',
        detail:
          '基于统一 Codex Bridge 本地 HTTP 接口，Hana 通过插件零操作联动，Codex、Claude Code 与 OpenCode 可借 hooks 无缝复用同一套游戏端桥接。',
      },
      {
        badge: '零阻塞容错',
        title: '停止前核对计时器状态，游戏未开静默让路',
        detail:
          '停止前先请求 /v1/timer-status 确认游戏处于非默认计时态再下发停钟指令，游戏未启动或桥接离线时静默容错，绝不干扰正常写代码。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '安装游戏端 BepInEx 本地桥接',
        detail: '将桥接 DLL 放入游戏插件目录并启动，在 127.0.0.1:29461 开放本机控制接口。',
      },
      {
        step: '02',
        title: 'AI 助手开始处理任务',
        detail: '捕获会话/用量事件并经 2 秒防抖确认后，自动下发 pomodoro.ui-start 启动番茄钟。',
      },
      {
        step: '03',
        title: '游戏角色同步进入专注陪伴',
        detail: '游戏内开启设定时长番茄钟，角色同步切换为工作状态陪伴编码。',
      },
      {
        step: '04',
        title: '任务结束 5 秒后自动结算休息',
        detail: 'Agent 回归空闲满 5 秒后核对计时状态并发送停止指令，角色随之休息。',
      },
    ],
    techStack: [
      'JavaScript (ESM)',
      'Hana Plugin SDK',
      'BepInEx (.NET / C#)',
      'Local HTTP REST API',
      'CLI Agent Hooks',
    ],
    architecture: [
      {
        title: '最小网络白名单声明式插件',
        detail:
          'manifest.json 将网络权限严格限定于 127.0.0.1:29461（6 秒超时、8 KiB 响应上限），并注册 start-pomodoro / stop-pomodoro / pomodoro-status 三个工具。',
      },
      {
        title: '双事件防抖定时器状态机',
        detail:
          'index.js 统一订阅 usage:record 与 session:message 维护独立启停定时器与激活态，并在插件卸载时彻底释放句柄与监听。',
      },
      {
        title: '兼容上游协议并附带 Windows 修正补丁',
        detail:
          '对齐上游 /health、/v1/timer-status 与 /v1/commands 协议，同时仓库提供修正版 codex-bridge-fix 供游戏端直接覆盖安装。',
      },
    ],
    usageNote:
      '公开 GPL-3.0 仓库；需已安装 Steam 游戏《Memory of Memorie》与 BepInEx 桥接插件，并在游戏配置中关闭壁纸模式即可自动联动。',
    related: ['lidsleep', 'aitank', 'lyric', 'fetch'],
  },

  glass: {
    eyebrow: '让选中文字浮于逐行透明液态玻璃之上',
    motif: 'glass',
    specs: [
      { label: '排版规则', value: '逐行独立中性玻璃胶囊 · 正文 100% 锐利' },
      { label: 'macOS 版', value: 'SwiftUI + AppKit 原生 NSGlassEffectView' },
      { label: 'Android 版', value: '纯 Java + AGSL RuntimeShader 折射 (~50 KB)' },
      { label: '工程验证', value: '双端系统边界调研 + 146 项像素回归断言' },
    ],
    highlights: [
      {
        badge: '真液态玻璃',
        title: '原生系统玻璃与 AGSL 纸面折射，而非半透明色块',
        detail:
          'macOS 直接调用系统真实 NSGlassEffectView / .glassEffect；Android 用 AGSL RuntimeShader 沿圆角 SDF 法线实时采样纸面纹理，还原边缘折射、轻色散与菲涅尔亮边。',
      },
      {
        badge: '逐行紧贴字形',
        title: '保留行间纸缝、文字置于玻璃之上零模糊',
        detail:
          '每行选区生成独立圆角玻璃底衬并精准贴合字符实际步进（不含行尾空白，误差 ≤1.5 pt），正文严格绘制于玻璃上层保持满锐度。',
      },
      {
        badge: '原生阅读手感',
        title: '完整对齐系统键鼠/触控选区与无障碍降级',
        detail:
          'macOS 支持拖选、双击选词、三击选段、方向键扩展与 ⌘D 摘录抽屉；Android 支持长按选词、玻璃水滴把手微调与浮动操作条，并尊重降低透明度设置。',
      },
      {
        badge: '试验台与审计',
        title: '自带材质试验台与像素级自动化验证',
        detail:
          'macOS 内置 GlassLab / SelectionLab 试验台与像素精度审计脚本；Android 原型 JellySel v2 完成了 146 项自动化断言与 WCAG 对比度复测。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '自绘排版层精算逐行字形边界',
        detail:
          'macOS 通过 CoreText、Android 通过 StaticLayout 逐行测算选中字符真实横向起止与字高。',
      },
      {
        step: '02',
        title: '在正文下方渲染独立玻璃胶囊',
        detail:
          '为每行选区生成独立圆角玻璃层（系统液态玻璃或 AGSL 纸面折射着色器），保留行间纸缝。',
      },
      {
        step: '03',
        title: '端点玻璃圆珠把手微调范围',
        detail: '拖动首尾两端玻璃把手即可字符级微调选区，越过另一端时自动交换锚点。',
      },
      {
        step: '04',
        title: '浮动玻璃 HUD 一键复制或摘录',
        detail: '选区稳定后自动浮出中性玻璃 HUD，显示字数行数并提供复制、全选与摘录收藏。',
      },
    ],
    techStack: [
      'Swift 6 & SwiftUI / AppKit',
      'NSGlassEffectView & CoreText',
      'Android Framework Java (~50 KB)',
      'AGSL RuntimeShader (SDF 折射)',
      'Jetpack Compose (JellySel 原型)',
    ],
    architecture: [
      {
        title: 'macOS 四层清晰架构与严格 Z 序',
        detail:
          'SwiftPM 划分为 LiquidGlassKit、SelectionCore、OildanceShell（4 套 3×3 MeshGradient 场景）与入口层，严格维持「纸面 → 玻璃选区 → CoreText 正文 → 把手 → HUD」层级。',
      },
      {
        title: 'Android 双路线验证：极简 AGSL 与 Compose 原型',
        detail:
          '正式移植版以纯 Framework Java（APK 约 50 KB）实现 API 33+ AGSL 真实纸面折射与低版本降级；前期 Compose 原型 JellySel v2 验证了 60fps 帧驱动与 146 项像素回归。',
      },
      {
        title: '系统级跨应用替换可行性实证',
        detail:
          '双端均完成公有 API 边界调研并确认系统未开放跨应用选区渲染挂载点，因而通过应用内自绘排版引擎达成 100% 视觉替换。',
      },
    ],
    editions: [
      {
        name: 'macOS 原生版',
        status: '本地主工程 · macOS 26+/27',
        detail:
          '调用系统真实 Liquid Glass API，含深潮/暮光/霜白/墨夜 4 场景、完整原生键鼠选区、摘录面板与材质试验台。',
      },
      {
        name: 'Android 版（AGSL + JellySel 原型）',
        status: '本地实验 · API 33+',
        detail:
          '50 KB 零依赖纯 Java AGSL 折射阅读器，及早期支持触屏+外接鼠标双交互的 Compose 原型。',
      },
    ],
    usageNote:
      '本地交互视觉实验项目（尚未公开发布仓库）；macOS 版依赖系统液态玻璃 SDK，Android AGSL 折射面向 Android 13+ 设备。',
    related: ['zoom', 'mist', 'liquid', 'purelisten'],
  },

  liquid: {
    eyebrow: '无泵无电机的 8 通道电毛细发光液柱频谱',
    motif: 'blueprint',
    specs: [
      { label: '液柱阵列', value: '8 通道（4.5×0.27×26 mm · 行程 16–20 mm）' },
      { label: '物理驱动', value: 'EWOD 电毛细效应（1–2 kHz AC · USB-C ≤5W）' },
      { label: '主控固件', value: 'ESP32-S3 + INMP441 + 1024 点 FFT' },
      { label: '原型进度', value: '20 零件 STL + 板 A DRC 0 违规 + 87 项固件断言' },
    ],
    highlights: [
      {
        badge: '无泵液光',
        title: '高压交变电场直驱液柱，导光板仅在液面接触处漏光',
        detail:
          '基于 Young–Lippmann 电润湿效应直接驱动导电染色水沿 PTFE 疏水膜升降，零机械泵与电机噪声；6 mm 侧入光导光板利用全反射破坏机制，使液柱本身发光、空气段保持暗态。',
      },
      {
        badge: '模拟呼吸感',
        title: '0.3 秒液体惯性与 √level 视觉线性补偿',
        detail:
          '毛细黏滞阻尼带来约 0.3 秒模拟机械 VU 表般的温润起伏而非生硬 LED 频闪；固件通过 duty = √level 补偿液柱高度与电压平方关系，让频谱高低线性直观。',
      },
      {
        badge: '软硬全栈',
        title: '参数化 CAD、双板 PCB 与真机编译固件齐备',
        detail:
          '已完成 20 个 watertight FreeCAD STL 零件、2 层沉金电极板（DRC 0 违规与 Gerber 复核通过）、4 层高压开关板设计，以及占用仅 13.2% RAM 的 ESP32-S3 固件。',
      },
      {
        badge: '预演与安规',
        title: '内置液体动力学网页预览与多重高压保护',
        detail:
          '无需实物即可在本地网页用合成节拍或麦克风预演 8 柱律动；硬件层配备每路 100 kΩ 限流、470 V 过压关断、看门狗及上电默认关闭高压功放保护。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'I2S 采音与 8 倍频程对数频谱 DSP',
        detail:
          'ESP32-S3 经 INMP441 以 16 kHz 采音，运行自研 1024 点 FFT、Hann 窗、AGC 与快起慢落包络。',
      },
      {
        step: '02',
        title: '平方根线性补偿与光耦高压调制',
        detail:
          '按 duty = √level 输出 8 路 12-bit 门控 PWM，经光耦隔离双 MOSFET 调制 1 kHz 高压载波。',
      },
      {
        step: '03',
        title: '电毛细抽吸与侧入光照明',
        detail:
          '电场降低 PTFE 接触角拉升液柱，WS2812 侧入光在液体接触区柔和漏出，断电靠表面张力回落。',
      },
      {
        step: '04',
        title: '旋钮调效与串口标定自检',
        detail:
          'EC11 编码器切换灯效与亮度，USB-CDC 串口支持分通道标定增益偏置与 32 秒逐柱扫压自检。',
      },
    ],
    techStack: [
      'ESP32-S3 (PlatformIO / C++)',
      'INMP441 I2S & 1024-pt Radix-2 FFT',
      'FreeCAD Parametric CAD (20 STLs)',
      'LCEDA PCB (2L ENIG + 4L HV Board)',
      'EWOD / TO-220F MOSFET + PC817',
      'WS2812 & HTML5 Dynamics Preview',
    ],
    architecture: [
      {
        title: '主机可测的纯 C++ 音频 DSP 引擎',
        detail:
          'fft.h 与 dsp.h 完全解耦 Arduino 依赖，在主机侧通过 87 项数值断言严格校验单频定位、包络时间常数、AGC 与 √level 线性度。',
      },
      {
        title: '绝对平整电极板与高压隔离板物理分离',
        detail:
          '板 A（2 层沉金）专责 8 条电极铜箔且顶层禁止过孔/焊盘以免刺穿 PTFE 疏水膜；板 B（4 层叠装）承载 800 V 背靠背 MOSFET、光耦隔离与自举电源。',
      },
      {
        title: '从悬浮油滴到电毛细的定量物理取舍',
        detail:
          '经前期计算否决响应需 1–11 秒且不受均匀场净力的油滴悬浮路线，锁定可控性更高的导电水 EWOD 液柱方案。',
      },
    ],
    usageNote:
      '硬件原型设计阶段（尚未公开发布仓库、未完成实物焊接与单通道 M0 实测）；板 B 高压安规走廊待最终收尾后打样验证。',
    related: ['levitation', 'glass', 'perf', 'mist'],
  },

  levitation: {
    eyebrow: '双探头 40 kHz 驻波移相悬浮单列样机',
    motif: 'blueprint',
    specs: [
      { label: '超声载波', value: '40 kHz 双极方波（半波长节点 ~4.29 mm）' },
      { label: '核心器件', value: 'RP2040 Pico + TB6612FNG + 400ST160 ×2' },
      { label: '可调支架', value: 'FreeCAD 参数化导轨（20–45 mm 可调）' },
      { label: '控制行程', value: '硬件移相步进 · 名义位移 ±1,000 µm' },
    ],
    highlights: [
      {
        badge: '裸寄存器移相',
        title: 'RP2040 硬件 PWM 同步起振与平滑相位步进',
        detail:
          'MicroPython 直接读写 RP2040 mem32 PWM 寄存器，单次写使能令上下探头同沿起振，再以硬件 PHASE_ADVANCE/RETARD 平滑步进带动驻波捕获点升降。',
      },
      {
        badge: '参数化夹具',
        title: '卡尺可微调孔径的导轨支架与夹环',
        detail:
          'FreeCAD 模型将探头外径与夹孔余量汇总至参数表（默认 Ø16.7 mm），配 M3 夹紧螺栓与 20–45 mm 竖直导轨，无需重绘即可适配不同批次换能器公差。',
      },
      {
        badge: '安全默认关',
        title: 'H 桥下拉待机与分步示波器验证清单',
        detail:
          '上电、复位或异常退出均默认拉低 STBY（配 10 kΩ 外部下拉）切断超声发射；配套空载/带载差分波形（CH1 − CH2）核查流程与限流台式电源接线规范。',
      },
      {
        badge: '阶梯路线',
        title: '从单列稳浮到多列音乐悬浮频谱的克制路径',
        detail:
          '按「单列静态稳浮 30 秒 → 移相往返测行程 → 双列共享时钟测串扰 → 六频段音频高度映射」四阶段渐进验证，避免盲目堆叠通道。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '3D 打印与同轴间距装配',
        detail:
          'PETG 打印底座与两枚探头夹具，安装面对面的 400ST160 换能器并将初设正面间距调至 25 mm。',
      },
      {
        step: '02',
        title: '限流接线与差分 40 kHz 波形核验',
        detail:
          'Pico 接 TB6612FNG 双 H 桥，用 5 V 限流电源供电并经示波器核对约 10 Vpp 双极方波与两路相位。',
      },
      {
        step: '03',
        title: '烧录固件并静态捕获 EPS 小球',
        detail:
          '写入 MicroPython 固件，串口发送 on 启动驱动并送入 1–2 mm 发泡聚苯乙烯小球定位驻波节点。',
      },
      {
        step: '04',
        title: '串口移相升降与行程实测',
        detail: '下发 pos <um> 或 pulse 往返指令，对照刻度尺相机记录真实峰峰行程与抗扰稳定性。',
      },
    ],
    techStack: [
      'Raspberry Pi Pico (RP2040)',
      'MicroPython (mem32 PWM)',
      'Pro-Wave 400ST160 (40 kHz)',
      'TB6612FNG Dual H-Bridge',
      'FreeCAD Parametric Model',
      'Bambu Studio (PETG)',
    ],
    architecture: [
      {
        title: '128 MHz 精确分频与限速移相防掉珠',
        detail:
          '固件将 RP2040 设为 128 MHz 经 4 分频与 800 周期生成精确 40 kHz 互补方波（开启 INVERT_B 双极驱动），每 5 ms 最多步进 4 个相位计数，避免节点突变甩落小球。',
      },
      {
        title: '非阻塞串口循环与异常强制停机',
        detail:
          '基于 select.poll 非阻塞解析 on / off / pos / pulse / status 指令，finally 块强制关闭 STBY 与 PWM 使能确保异常退出零残留输出。',
      },
      {
        title: '多档间距干涉与切片预检查',
        detail:
          '装配模型已完成 20 / 25 / 45 mm 三档干涉检查与 PETG 试切片，固件寄存器状态机亦已通过软件模拟验证。',
      },
    ],
    usageNote:
      '当前为单列样机设计与仿真验证阶段（尚未公开发布仓库）；支架夹紧力、实际悬浮能力、行程与 40 kHz 声泄漏均待搭建实验台实物验证。',
    related: ['liquid', 'perf', 'glass', 'iterator'],
  },
}
