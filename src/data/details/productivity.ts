import type { ProjectDetail } from './types'

export const productivityDetails: Record<string, ProjectDetail> = {
  update: {
    eyebrow: 'Android 开源与直链应用聚合更新器',
    motif: 'ledger',
    specs: [
      { label: '运行平台', value: 'Android 9+ · 纯系统 API (Java 21)' },
      { label: '聚合源', value: 'F-Droid / Izzy / Obtainium / Xposed / Git' },
      { label: '远端预检', value: 'HTTP Range 远程解析二进制 AXML 清单' },
      { label: '安装模式', value: '系统安装器 / Shizuku 静默 / USB ADB' },
    ],
    highlights: [
      {
        badge: '双层排重',
        title: '自动排除应用商店渠道，聚焦开源与直链软件',
        detail:
          '联合 Android InstallSourceInfo（含 updateOwner）与小米应用商店、Google Play 公开页面剔除商店托管应用，专注追踪 F-Droid、IzzyOnDroid、Obtainium 目录、Xposed 与 Git 发布页。',
      },
      {
        badge: '零全量预读',
        title: 'HTTP Range 远程定位并解析 APK 清单',
        detail:
          '自研 ZIP 中央目录定位与二进制 AndroidManifest.xml（AXML）解析器，只拉取尾部与清单压缩片段即可预读包名、versionCode 与 minSdk，无需先下完整包。',
      },
      {
        badge: '严密验签',
        title: '固定仓库证书指纹与安装前全量核验',
        detail:
          '仓库索引 JAR 采用固定 SHA-256 证书校验与增量 diff 同步；APK 落盘后核对哈希、包名、版本号、minSdk、testOnly 及已装签名证书，任意不符立即拒绝安装。',
      },
      {
        badge: '三模安装',
        title: '系统安装器、Shizuku 静默与 USB ADB 伴侣',
        detail:
          '默认走系统安装器；授权 Shizuku 后经 AIDL UserService 自动静默覆盖更新；亦附带 Python USB ADB 伴侣脚本，由电脑执行批量覆盖安装。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '本机扫描与商店渠道过滤',
        detail: '读取当前用户已装应用，剔除系统及商店托管条目，待核实项暂缓入队。',
      },
      {
        step: '02',
        title: '多源索引同步与版本预检',
        detail: '流式校验并裁剪仓库索引，结合 Git/官网发布页与 Range 远端读清单筛选真实新版。',
      },
      {
        step: '03',
        title: '自适应分段下载与防抖动切换',
        detail: '按网络动态调度 1–4 路并发与大包分段，直连慢速或失败时平滑切换至备用代理线路。',
      },
      {
        step: '04',
        title: '全量验签与并行队列安装',
        detail: '校验哈希与签名证书一致后入安装队列，与后续下载并行推进，支持暂停与断点续传。',
      },
    ],
    techStack: [
      'Java 21 & Android SDK',
      'Shizuku API & AIDL UserService',
      'HTTP Range & Binary AXML Parser',
      'PackageManager / InstallSourceInfo',
      'Streaming JsonReader + AtomicFile',
      'Python 3 USB ADB Companion',
    ],
    architecture: [
      {
        title: 'Range 远程解析二进制 AndroidManifest.xml',
        detail:
          'ApkMetadata 仅以 Range: bytes=-65557 拉取 ZIP EOCD 定位中央目录，精准抽取压缩清单并在本地解析 AXML 字符串池与 versionCodeMajor，省去无效大包流量。',
      },
      {
        title: '防震荡双线路传输状态机',
        detail:
          'DownloadRoute 优先直连，持续低速或遇 403/429/5xx 自动切至备用线路，代理失败最多回退一次杜绝线路反复横跳，配合 TransferGate 支持安全暂停与 ETag 续传。',
      },
      {
        title: '流式裁剪索引与低内存落盘',
        detail:
          'Catalog 利用 JsonReader + DigestInputStream 边校验全量索引 SHA-256 边仅保留设备已装包名节点，大幅压缩内存与磁盘开销。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；纯设备端匹配不上传完整应用列表，按需搭配 Shizuku 或桌面 USB ADB 伴侣实现批量静默更新。',
    related: ['notice', 'codec', 'awake', 'class'],
  },

  bili: {
    eyebrow: '复用登录态的 B 站收藏管理与 AI 命令台',
    motif: 'glass',
    specs: [
      { label: '扩展架构', value: 'Manifest V3 · 纯原生 ESM（零构建）' },
      { label: '最小权限', value: '仅 scripting + B 站域名 · 零导 Cookie' },
      { label: 'AI 接入', value: '内置结构化 JSON 命令台 + 分段输出' },
      { label: '风控护栏', value: '--dry-run 预览 · --account 校验 · 游标续扫' },
    ],
    highlights: [
      {
        badge: '零导 Cookie',
        title: '同站隔离世界复用当前浏览器登录态',
        detail:
          '无需外部守护进程、Node 环境或导出 Cookie，扩展仅复用当前 Edge 配置下的 B 站登录态，在 ISOLATED 世界发起同源请求，杜绝凭证外泄。',
      },
      {
        badge: '全功能管理',
        title: '多夹跨搜、批量搬运与失效视频清理',
        detail:
          '统一管理自建与订阅收藏夹，支持新建（默认私密）、编辑、按 BV/AV/链接添加、每批 20 项批量复制/移动/取藏、清理失效视频及跨夹检索与 JSON 导出。',
      },
      {
        badge: 'AI 命令台',
        title: '面向浏览器 Agent 的内置 JSON 命令台',
        detail:
          '提供 status、folders、items、search、stats、export 等完整子命令，统一返回结构化 JSON，超长输出支持「下一段」分页读取或完整下载。',
      },
      {
        badge: '限流续扫',
        title: '分页游标断点续扫与风控保留进度',
        detail:
          '大收藏夹支持 --max-pages 分批扫描并输出 nextCursor；触发 412/429/-352 风控限流时完整保留已采集数据并返回精准续扫位置。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '侧载扩展并自动复用登录态',
        detail: '在 Edge 开发者模式加载扩展，直接复用同一配置下已登录的 B 站账号。',
      },
      {
        step: '02',
        title: '跨夹全文检索与可视化整理',
        detail: '在管理页按标题、简介或 UP 主跨夹筛选，批量移动条目或一键清理失效视频。',
      },
      {
        step: '03',
        title: 'AI 命令台预览并执行批处理',
        detail: '先以 --dry-run 和 --account UID 核对写入计划，再执行整理并导出 JSON 归档。',
      },
    ],
    techStack: [
      'Edge / Chrome Extension MV3',
      'Vanilla ES Modules',
      'chrome.scripting (ISOLATED World)',
      'Bilibili Web Fav API',
      'Structured JSON CLI Protocol',
    ],
    architecture: [
      {
        title: '临时后台标签页与站内 CSRF 账号核验',
        detail:
          '写操作优先复用已有 B 站标签页，否则静默开启临时页并于空闲 8 秒自动回收；在 ISOLATED 世界现场比对 DedeUserID 与预期账号并注入 bili_jct，账号切换立即中止。',
      },
      {
        title: '可恢复游标扫描与防停滞检测',
        detail:
          'search / export / stats 共用统一扫描引擎，按资源去重并检测分页停滞（PAGINATION_STALLED），遇风控即刻保留进度输出 nextCursor。',
      },
      {
        title: '写入不确定性显式建模',
        detail:
          '面对 5xx 或站内中断绝不盲目报成功或自动重试，而是返回 WRITE_OUTCOME_UNKNOWN 错误码提示先重读目标状态再决策。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；独立侧载的 Edge MV3 扩展，不导出或上传任何账号凭证，仅在当前浏览器本地运行。',
    related: ['playlist', 'class', 'purelisten', 'fetch'],
  },

  playlist: {
    eyebrow: '网易云歌单整理、重复分析与 AI 命令台',
    motif: 'vinyl',
    specs: [
      { label: '扩展架构', value: 'Manifest V3 · 纯原生 ESM（零依赖）' },
      { label: '歌单体系', value: '云端自建 / 收藏歌单 / 账号隔离本机歌单' },
      { label: '安全移动', value: '先复核目标收录再移出源端 · 防丢歌' },
      { label: '并发控制', value: 'Web Locks 跨页串行 + --confirm 防误删' },
    ],
    highlights: [
      {
        badge: '三类统一',
        title: '云端自建、收藏与本机歌单双检整理',
        detail:
          '左栏清晰划分三类歌单，支持「搜歌单」与「搜曲库」双维度检索；本机歌单按账号隔离存于本地存储，便于网页端新建受限时自由编排与跨端复制。',
      },
      {
        badge: '重复画像',
        title: '跨歌单重复曲目检测与曲库统计',
        detail:
          '按歌曲 ID 全局去重，直观列出跨多个歌单重复收藏的歌曲、高频歌手排行、去重总时长与元数据缺失项，支持纯元数据 JSON 分批导出。',
      },
      {
        badge: '两阶段移动',
        title: '先验目标收录再移除来源，杜绝丢歌',
        detail:
          '跨歌单移动最多支持单次 50 首，写入目标后重新拉取目标歌单逐首核验收录成功，确认无误后再移除源歌单曲目。',
      },
      {
        badge: 'AI 命令台',
        title: '无端口扩展内命令台与危险操作双确认',
        detail:
          '无需开放本地端口或运行守护进程，直接在扩展页执行结构化命令，支持 --dry-run、--account 校验，删除歌单强制 --confirm 复填 ID。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '绑定同配置网易云网页登录态',
        detail: '在 Edge 同一配置下登录网易云网页版，扩展自动关联活跃网页标签页。',
      },
      {
        step: '02',
        title: 'ISOLATED / MAIN 双世界安全执行',
        detail:
          '读请求在隔离世界完成；写操作核对账号后切入同文档 MAIN 世界委托页面原生客户端提交。',
      },
      {
        step: '03',
        title: '分析重复、批量搬运与分批导出',
        detail: '勾选曲目执行安全复制/移动，或经 AI 命令台配合游标完成全量统计与导出。',
      },
    ],
    techStack: [
      'Edge / Chrome Extension MV3',
      'Vanilla ES Modules',
      'ISOLATED + MAIN World Scripting',
      'Web Locks API (navigator.locks)',
      'Structured JSON CLI Protocol',
    ],
    architecture: [
      {
        title: '不提取、不逆向鉴权参数的双世界委托写入',
        detail:
          '先在 ISOLATED 世界核对当前登录 uid，再锁定同一 documentId 切入 MAIN 世界委托页面原生请求客户端提交，彻底免去凭证抓取或参数外泄风险。',
      },
      {
        title: '两阶段移动与细粒度故障分级',
        detail:
          '针对移动链路明确区分 COPY_UNCONFIRMED（目标未确认，源曲目完整保留）与 PARTIAL_MOVE，并从协议层禁止跨云端/本机执行 move 仅允许 copy。',
      },
      {
        title: 'Web Locks 跨标签页写入串行化',
        detail:
          '全部写操作经 navigator.locks 串行调度，避免多标签页并发整理引发状态覆盖，同时清晰识别网页端接口 403 并给出本机歌单回退指引。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；仅复用浏览器既有网页登录态，导出结果仅含曲目与歌单元数据（不含音频文件）。',
    related: ['bili', 'purelisten', 'class', 'moontone'],
  },

  class: {
    eyebrow: '全平台学习通看板与本地 MCP 助手',
    motif: 'ledger',
    specs: [
      { label: '覆盖终端', value: 'Edge MV3 / Android / iOS / Node CLI' },
      { label: '视觉语言', value: 'Neo-Brutalism + 独立设计墨蓝夜色' },
      { label: '采集耗时', value: '纯 HTTP 并发同步，热态全量约 4 秒' },
      { label: 'AI 接入', value: '桌面 CDP CLI + 移动端 127.0.0.1 MCP' },
    ],
    highlights: [
      {
        badge: '四端同核',
        title: 'WebView Shim 让同一套数据层零改动跑四端',
        detail:
          '通过 mobile-bridge 兼容层模拟 window.chrome 与同域 fetch，使浏览器扩展的数据采集引擎一行不改直接运行于 Android 与 iOS 原生 WebView 壳内。',
      },
      {
        badge: '新粗野主义',
        title: '7 页课程工作台与独立配色的墨蓝夜色',
        detail:
          '覆盖主页、月历、作业、任务点、多级资料目录树、通知中心与设置；3px 硬边框配自绘粗线 SVG，深色模式独立重做为「墨蓝夜色」并完整适配移动端手势切月。',
      },
      {
        badge: '原生影音缓存',
        title: '硬解播放器 GPU 超分与 512 MiB LRU 预览',
        detail:
          'Android 集成 Media3 ExoPlayer（Lanczos + 锐化 GPU 超分与多画质无缝切换），iOS 对齐 AVPlayer + Core Image Metal 超分与 QuickLook，辅以 512 MiB 应用内预览缓存。',
      },
      {
        badge: 'AI 只读接口',
        title: '桌面独立 Profile CLI 与手机内置 MCP 服务器',
        detail:
          '桌面端提供零依赖 Node.js 22+ CLI（独立 Edge Profile + CDP）；Android/iOS 内置仅监听回环 127.0.0.1:18791 的 HTTP CLI 与 9 工具 MCP Streamable HTTP 服务。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '登录自愈与异常重定向修正',
        detail: '自动清理半掉线 Cookie 死循环并改写高校内网异常端口跳转，一键入站直达工作台。',
      },
      {
        step: '02',
        title: '并发纯 HTTP 采集与流式进度',
        detail: '首轮离屏补齐课程 Token 后全走纯 HTTP 并发拉取作业、补交、任务点、资料树与通知。',
      },
      {
        step: '03',
        title: '月历排期与原生硬解/缓存预览',
        detail: '从当日日程直达课程页，在移动端以硬解超分播放器看视频任务点或离线缓存翻阅课件。',
      },
      {
        step: '04',
        title: '只读优先的 CLI 与 MCP 检索',
        detail: '供桌面或手机侧 AI 代理按只读接口查询截止时间、公告正文与导出结构化 JSON。',
      },
    ],
    techStack: [
      'Edge MV3 (DNR / Alarms)',
      'Android Java + Media3 ExoPlayer',
      'iOS Swift + AVPlayer / Core Image',
      'Node.js 22+ WebSocket & CDP',
      'MCP Streamable HTTP (JSON-RPC 2.0)',
      'Neo-Brutalism Vanilla CSS',
    ],
    architecture: [
      {
        title: '根治半掉线重定向死循环与 3004 缺参',
        detail:
          '定位长期残留会话与过期登录态共存引发的无限 302 互跳，在导航前自动体检清理 Cookie；借助 MV3 DNR 与原生拦截改写端口跳转，并自动补齐作业链接缺失的 openc 参数。',
      },
      {
        title: 'Android / iOS 异构桥接的精确对齐',
        detail:
          'Android 经 @JavascriptInterface 提供同步桥接；针对 iOS WKWebView 无原生同步桥的限制，以 window.prompt() + WKUIDelegate 实现真同步桥，并将 WKHTTPCookieStore 与原生存储双向镜像。',
      },
      {
        title: '双端逐字节对齐的本机 MCP 与 SW 自愈',
        detail:
          'Android（ServerSocket）与 iOS（NWListener）逐字节对齐实现 /health、/v1/cli 与 /mcp 端点；桌面扩展唤醒时自动清理 Service Worker 休眠遗留的同步锁。',
      },
    ],
    editions: [
      {
        name: 'Edge 浏览器扩展',
        status: '本地 v2.7.1',
        detail: '完整 7 页新粗野主义看板、DNR 跳转修正、30 分钟轮询、流式进度与批量资料下载。',
      },
      {
        name: 'Android 原生壳',
        status: '本地 v2.7.5',
        detail:
          '纯 Java 容器 + Media3 ExoPlayer GPU 超分 + 512 MiB LRU 缓存 + 内置 127.0.0.1 MCP 服务。',
      },
      {
        name: 'iOS 原生壳',
        status: '本地 v2.7.5-ios',
        detail:
          '纯 Swift 零三方依赖移植（AVPlayer + Core Image Metal 超分 + QuickLook + Network.framework MCP）。',
      },
      {
        name: '桌面 / 移动 CLI (xxt)',
        status: '本地 Node.js 22+',
        detail: '零 npm 依赖命令行工具，隔离 Profile + CDP 或直连手机回环 MCP，默认只读禁止代刷。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；面向高校部署学习通的个人效率工作台，登录态仅存于本机沙盒，CLI/MCP 默认只读且不提供自动答题或代刷功能。',
    related: ['bili', 'playlist', 'update', 'fetch'],
  },

  fetch: {
    eyebrow: 'DSH 零依赖按域名路由与回退抓取插件',
    motif: 'blueprint',
    specs: [
      { label: '插件平台', value: 'DeepSeek Harness Cordis Bundle' },
      { label: '运行依赖', value: '零第三方依赖（仅 Node.js ≥24.9 内置）' },
      { label: '双路后端', value: 'local（免费代理直抓）/ deepseek（MD）' },
      { label: '规则引擎', value: '精确域名 / 子域通配 / 后缀 / 正则' },
    ],
    highlights: [
      {
        badge: '成本与可达',
        title: '按域名在免费本机代理与云端解析间分流',
        detail:
          '默认所有域名走零计费的本机抓取（自动继承 Harness 代理策略直达海外站点），仅对规则命中的站点调用 DeepSeek Fetch API 获取干净 Markdown。',
      },
      {
        badge: '四类规则',
        title: '按序首条命中的缓存编译域名引擎',
        detail:
          '同时支持精确域名、纯子域通配、含裸域后缀与正则匹配，编译结果自动缓存，非法正则安全降级不拖垮整条管线。',
      },
      {
        badge: '可控回退',
        title: '双向回退策略与取消信号精准穿透',
        detail:
          '支持云端失败回退本地（默认开启）与本地失败回退云端（默认关闭防误计费）；收到调用方 AbortSignal 时立刻终止绝不误重试。',
      },
      {
        badge: '可观测审计',
        title: '零外部依赖热加载与 JSONL 路由日志',
        detail:
          '脱离 peer 依赖可从工作区直接加载；开启 debugLog 后每次抓取记录会话 ID、命中规则、各后端耗时与结果的 JSONL 诊断日志。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Cordis Patch 声明式挂载',
        detail:
          '通过 cordis.patch.yml 将 web.fetchProvider 绑定为 fetch-router 并加载用户自定义规则。',
      },
      {
        step: '02',
        title: '提取主机名并生成执行计划',
        detail: '按序匹配规则确定主后端，并结合回退开关生成有序抓取步骤。',
      },
      {
        step: '03',
        title: '安全护栏内抓取与多级鉴权',
        detail:
          'local 在字节/字符/超时/同源重定向限制内流式抓取；deepseek 按账号 Token、配置 Key 与环境变量顺序鉴权。',
      },
      {
        step: '04',
        title: '失败回退与 JSONL 诊断落盘',
        detail: '非取消类错误自动切换备选后端，并异步记入 best-effort 路由日志。',
      },
    ],
    techStack: [
      'DeepSeek Harness Cordis API',
      'Node.js ≥24.9 Native ESM',
      'Native fetch & AbortSignal.any',
      'ReadableStream & TextDecoder',
      'Node Test Runner',
    ],
    architecture: [
      {
        title: '严格的本机安全护栏与流式截断',
        detail:
          'localFetch 拦截超长 URL、非 HTTP(S)、内嵌凭据 URL 与跨源重定向，直接读取 response.body 流在超出 5 MB 字节或 100K 字符时立刻 cancel 释放内存。',
      },
      {
        title: '零宿主依赖的纯函数规则核心',
        detail:
          'lib/rules.js 将主机提取、规则编译缓存与执行计划生成完全抽离，脱离宿主即可直接运行 Node 原生单元测试验证所有边界。',
      },
      {
        title: '401 令牌吊销与错误隔离日志',
        detail:
          '账号令牌遇到 401 时主动 rejectToken 促成下次降级至 API Key；诊断日志写入完全异常隔离，确保只读环境不中断主抓取。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；适配 DeepSeek Harness 公开 ctx.web 接口，可与浏览器渲染类抓取插件搭配覆盖重 JS 页面。',
    related: ['bili', 'class', 'update', 'lidsleep'],
  },
}
