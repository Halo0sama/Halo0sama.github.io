import type { ProjectDetail } from './types'

export const audioSysDetails: Record<string, ProjectDetail> = {
  purelisten: {
    eyebrow: '独占音频直通播放器与 3D 唱片空间',
    motif: 'vinyl',
    specs: [
      { label: '独占引擎', value: 'Core Audio Hog Mode / UAC2 usbfs 直驱' },
      { label: '采样率策略', value: '逐曲自动匹配原生采样率，消除系统 SRC' },
      { label: '核心架构', value: '无锁 SPSC 环形缓冲 + libebur128 响度' },
      { label: '桌面空间', value: '原生 Metal 3D「莱茵空间」+ MetalFX' },
    ],
    highlights: [
      {
        badge: '独占直通',
        title: '绕过系统混音器，逐曲自动对齐采样率',
        detail:
          '播放前探测音源原生采样率并申请硬件独占（macOS 走 Core Audio Hog Mode，Android 走 Linux usbfs 等时直驱），解码后的 Float32 PCM 直写 DAC，链路页透明呈现位完美判定状态。',
      },
      {
        badge: '无损平衡',
        title: '硬件电平优先与 ITU-R BS.1770 响度平衡',
        detail:
          '双端共用 libebur128 测算全曲响度与真峰值（目标 -18 LUFS、只降不升）；当 DAC 支持可读写硬件音量时优先合并下发硬件电平指令，最大程度保持 PCM 样本原样送出。',
      },
      {
        badge: '多源流式',
        title: '网易云、B 站与直链边播边缓',
        detail:
          '聚合网易云无损/Hi-Res、B 站视频/分 P/收藏夹音轨与 FLAC/WAV/M4A 音频直链；FLAC 与 DASH 支持整曲下完前流式解码与按需拖动，以 URL + 请求头 SHA-256 严格隔离缓存。',
      },
      {
        badge: '莱茵空间',
        title: '原生 Metal 三维唱片空间与 MetalFX 超分',
        detail:
          'macOS 版在菜单栏面板与正在播放窗口之外内置 3D 音乐空间，基于原生 Metal 渲染唱片盒展开、玻璃透射、阴影、AO 与景深，支持四档画质及 MetalFX 超分与帧生成调节。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '接入多源曲库并流式探测',
        detail:
          '登录网易云或导入 B 站收藏与直链（Android 版另支持本地目录扫描），在完整下载前启动流式解码与格式探测。',
      },
      {
        step: '02',
        title: '独占接管 DAC 并切换采样率',
        detail:
          '锁定所选 3.5mm 耳机孔或外置 USB/雷雳 DAC，将硬件标称采样率切换至与当前音源一致，并协商硬件音量或数字增益。',
      },
      {
        step: '03',
        title: '无锁缓冲直出与链路核验',
        detail:
          '解码线程向 SPSC 环形缓冲供数，隔离实时硬件 I/O 回调；在「播放链路」面板实时核对编码、位深、缓冲与衰减状态。',
      },
      {
        step: '04',
        title: '暂停释放与安全音量保护',
        detail:
          '暂停或拔插设备时即刻归还独占权限并还原原系统音量；默认 10% 安全上限，切换外置解码器自动收敛防爆音。',
      },
    ],
    techStack: [
      'Swift / SwiftUI / AppKit',
      'Core Audio Hog Mode & HAL IOProc',
      'Metal & MetalFX',
      'libebur128 (ITU-R BS.1770)',
      'C++17 JNI & Linux usbfs (UAC2)',
      'Android Media3 ExoPlayer',
    ],
    architecture: [
      {
        title: '实时回调零阻塞的 64 字节对齐无锁环形缓冲',
        detail:
          'RingBuffer 采用手动对齐内存与 acquire/release 原子内存序协调解码与 Core Audio IOProc 实时线程，将网络抖动彻底隔离在音频回调之外，欠载时平滑补零并渐变起声。',
      },
      {
        title: '硬件音量租约与严格位完美判定',
        detail:
          'HardwareVolumeLease 将手动音量与响度补偿统一折算为 dB 下发硬件电平并回读核对；仅在无损编码、无重采样、软件增益为 1 且设备位深充足时点亮位完美徽章。',
      },
      {
        title: '跨端共用 C 响度内核与 Android usbfs 等时驱动',
        detail:
          'macOS 与 Android NDK 共用同一份 ebur128.c；Android 侧直接通过 USBDEVFS_URB_TYPE_ISO 提交 4 路输出 URB 与 2 路显式反馈端点 URB，随 DAC 反馈动态对齐帧率节拍。',
      },
    ],
    editions: [
      {
        name: 'macOS 桌面版（公开仓库）',
        status: '已公开 · macOS 26+',
        detail:
          'Apple Silicon / Intel 通用包，包含菜单栏面板、正在播放主窗口、Core Audio Hog Mode 独占直通与原生 Metal「莱茵空间」（支持 MetalFX 超分与帧生成）。',
      },
      {
        name: 'Android 原生版',
        status: '未发布 · 本机开发中',
        detail:
          'Java + C++17 JNI 构建，复刻纵向小播放器与玻璃分段导航，支持本地目录扫描、同目录 LRC、悬浮歌词频谱、实体音量键接管与 UAC2 USB DAC 独占直驱。',
      },
    ],
    usageNote:
      'macOS 版独占播放时其他应用声音会暂时静音并在暂停后自动恢复，接管系统媒体键需辅助功能权限；Android 版 USB 独占直驱需授予 USB 设备访问权限及支持显式反馈端点的 UAC2 DAC。',
    related: ['moontone', 'codec', 'route', 'playlist'],
  },

  moontone: {
    eyebrow: '多机低延迟音频串流与本地混音',
    motif: 'mixer',
    specs: [
      { label: '并发路数', value: '最高 32 路 Sunshine 主机同连混音' },
      { label: '传输链路', value: 'Opus / Moonlight + LocalSocket PCM' },
      { label: '统一混音', value: '48 kHz / 双声道 / 16-bit 低延迟输出' },
      { label: '双向扩展', value: '单机麦克风 UDP 48100 上行 + mDNS' },
    ],
    highlights: [
      {
        badge: '多机混音',
        title: '一副耳机同时听见多台电脑',
        detail:
          '无需改动 Sunshine 服务端，手机端可同时连接多达 32 台 PC 主机并统一混音到单个 AudioTrack，每路电脑独立支持连接、断开、手机端静音与独立音量滑块。',
      },
      {
        badge: '纯音会话',
        title: '零画面开销的纯音频串流模式',
        detail:
          '优先请求 audioOnly 会话标记，对不支持纯音模式的 Sunshine 版本以 640×480@1fps 极轻量虚拟帧维持连接存活，手机端完全免去视频渲染开销。',
      },
      {
        badge: '自适应缓冲',
        title: '微速插值追赶，平滑吸收网络抖动',
        detail:
          '记录近 30 秒到包抖动尖峰动态维持保护余量，网络恢复平稳后以最高 ±0.5% 线性插值微调采样速率平滑消去积压，不靠整包跳播硬追延迟导致咔哒声。',
      },
      {
        badge: '语音上行',
        title: '手机麦克风回传电脑与动态取色界面',
        detail:
          '单机连接时可将手机麦克风经 UDP 48100 回传至电脑端（配套 Python 接收端与 CLI 调试工具），界面采用 Material 3 Expressive 与 Material You 动态取色。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '局域网 mDNS 发现或指定 IP',
        detail: '自动发现同网段 Sunshine 主机，跨子网主机可手动填 IP 完成配对。',
      },
      {
        step: '02',
        title: '主进程分配独立 Worker 槽位',
        detail:
          '主进程拿到 RTSP 会话参数与密钥后，为每台电脑拉起独立 Android 进程建立 Moonlight 串流。',
      },
      {
        step: '03',
        title: 'LocalSocket 二进制汇聚与混音',
        detail:
          '各 Worker 将解码后的 48 kHz PCM 经自定义二进制帧传回主进程，由 AudioMixer 宽精度叠加归一化输出。',
      },
      {
        step: '04',
        title: '单面板独立控音与语音回传',
        detail:
          '随时调整各电脑音量或一键静音（支持最多 3 次自动重连），单机时可一键开启麦克风上行。',
      },
    ],
    techStack: [
      'Kotlin & Jetpack Compose',
      'Material 3 Expressive',
      'moonlight-common-c (NDK/JNI)',
      'Multi-Process Android Services',
      'LocalSocket Binary PCM Protocol',
      'Low-Latency AudioTrack',
    ],
    architecture: [
      {
        title: '32 个独立进程绕过上游全局状态限制',
        detail:
          'moonlight-common-c 与 MoonBridge JNI 存在全局静态连接状态无法同进程并发；MoonTone 声明 :conn1~:conn32 独立进程承载 Worker，主进程专注控制面与混音播放。',
      },
      {
        title: '纯二进制 MTPC 帧头的 LocalSocket 流',
        detail:
          'Worker 与主进程采用定长帧头 [magic "MTPC" + seq + sampleRate + channels + length + payload] 传输纯 PCM，连接就绪与异常断开完全由首帧到达与 EOF 驱动。',
      },
      {
        title: '双层自适应延迟与欠载调优',
        detail:
          'AdaptivePcmBuffer 以 40 ms 默认预缓冲配合 ±0.5% 微速插值平衡延迟与流畅度，PlaybackBufferTuner 同步动态调节 AudioTrack 有效写入帧上限。',
      },
    ],
    usageNote:
      '支持 Android 7.0+（arm64），免 Root，需局域网内电脑运行 Sunshine；开启手机麦克风上行回传需授予录音权限。',
    related: ['purelisten', 'route', 'codec', 'voice'],
  },

  codec: {
    eyebrow: '免 Root 蓝牙编码自动守护工具',
    motif: 'mixer',
    specs: [
      { label: '支持协议', value: 'SBC / AAC / aptX 全系 / LDAC / LHDC' },
      { label: '唤醒机制', value: 'CompanionDeviceManager 息屏在场拉起' },
      { label: '切换通道', value: 'A2DP 隐藏接口直写 + 读回闭环校验' },
      { label: '运维接口', value: 'adb content call CLI + 300 条环形日志' },
    ],
    highlights: [
      {
        badge: '免无障碍直写',
        title: '重连数秒内经系统接口恢复首选编码',
        detail:
          '蓝牙耳机重连后直接调用系统 A2DP 编解码偏好接口写入目标协议与码率，无需常驻无障碍服务模拟点击（无障碍仅保留作默认关闭的兜底路径）。',
      },
      {
        badge: '息屏唤醒',
        title: '零常驻通知，休眠态由系统主动拉起',
        detail:
          '依托 Android CompanionDeviceManager 设备在场回调，耳机 ACL 建连瞬间由系统直接唤醒应用完成编码恢复，日常几乎零后台开销。',
      },
      {
        badge: '分机记忆',
        title: '每副耳机独立预设与建连初期持续看守',
        detail:
          '按蓝牙设备分别记忆编码器与码率档位，自动跳过耳机不支持的组合；写入后读回核验并在连接初期短窗口内看守，拦截系统或耳机的二次回落。',
      },
      {
        badge: '实时诊断',
        title: '编码规格直览与 ADB CLI 集成',
        detail:
          '无需翻找开发者选项即可直览当前编码、采样率、位深与码率档位；内置 ContentProvider CLI，单条 adb 命令即可查状态、触发修复或导出日志。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '为每副耳机保存编码与码率预设',
        detail: '选择目标协议（如 LDAC 990 kbps / LHDC 900 kbps / 自适应）并启用连接后自动切换。',
      },
      {
        step: '02',
        title: '蓝牙重连触发在场服务唤醒',
        detail:
          '耳机回连时由 CompanionDeviceService 接收系统在场回调拉起进程并等待 A2DP 代理就绪。',
      },
      {
        step: '03',
        title: '最高优先级直写与读回闭环校验',
        detail:
          '以 ROM 最高优先级下发 BluetoothCodecConfig 并读回当前生效规格，出现回退即在窗口内自动纠正。',
      },
      {
        step: '04',
        title: '可选 Shizuku 增强与 CLI 运维',
        detail:
          '搭配 Shizuku 可自动关联新耳机并探测自适应码率日志，也支持通过 adb 命令接入自动化流程。',
      },
    ],
    techStack: [
      'Java & Android Material',
      'BluetoothA2dp / CodecConfig',
      'LSPosed HiddenApiBypass',
      'CompanionDeviceManager',
      'Shizuku API (Optional)',
      'ContentProvider ADB CLI',
    ],
    architecture: [
      {
        title: '突破 AOSP 默认优先级常量的直写参数',
        detail:
          '实测发现在 HyperOS 上 AOSP 默认最高优先级低于 SBC 默认值导致直写静默失效，改用 ROM 实际最高优先级 1000000 配合窄采样率/位深配置，实现免断连即时切换。',
      },
      {
        title: '读写单线程池隔离防面板阻塞',
        detail:
          'DirectorCore 将写修复任务与实时状态快照拆至独立单线程池，并对较重的自适应码率日志探测按周期节流，确保界面刷新流畅且不被重试流程阻塞。',
      },
      {
        title: '冷启动唤醒与内存环形诊断',
        detail:
          '通过 CompanionListenerService 承接无常驻通知的冷启动唤醒，CliProvider 与界面共享单例核心及 300 条内存环形日志。',
      },
    ],
    usageNote:
      '支持 Android 8.0+，免 Root 且日常修复不依赖无障碍服务（主要在小米 HyperOS 上实测）；可选配合 Shizuku 自动关联新耳机与探测自适应码率。',
    related: ['route', 'purelisten', 'moontone', 'notice'],
  },

  route: {
    eyebrow: '免 Root 系统音频路由与环回控制',
    motif: 'mixer',
    specs: [
      { label: '控制范围', value: '全局媒体输出 + 本 App 独立收放试音' },
      { label: '系统接口', value: 'IAudioService 媒体策略首选设备' },
      { label: '安全保护', value: 'MediaRouteLease 租约 + 进程退出还原' },
      { label: '自动化', value: 'NanoHTTPD 127.0.0.1:8767 + Python CLI' },
    ],
    highlights: [
      {
        badge: '全局媒体',
        title: '免 Root 切换系统级媒体输出端点',
        detail:
          '借助 Shizuku Shell 权限对接 Android 12+ 媒体策略首选设备接口，在机身扬声器、蓝牙 A2DP 与跟随系统间一键切换并实时读回核验。',
      },
      {
        badge: '租约恢复',
        title: '防误覆盖他方修改与崩溃自愈回滚',
        detail:
          '写入前快照原系统配置并注册 Binder 死亡监听，退出或服务意外中断后自动还原；恢复前先校验当前值是否仍归属己方写入，绝不覆写其他应用的新改动。',
      },
      {
        badge: '全端点试音',
        title: '精准区分多麦、听筒、蓝牙与 USB 设备',
        detail:
          '动态感知机身麦克风、扬声器、听筒、蓝牙 A2DP/SCO/LE、有线与 USB 设备插拔；内置 1 秒测试音与 4 秒录音回放，实时核对系统报告的实际收发设备。',
      },
      {
        badge: '脚本控制',
        title: '仅回环 HTTP API 与多设备 Python CLI',
        detail:
          '内置仅监听 127.0.0.1:8767 的本机服务，配套 Python CLI 按 adb 序列号自动分配转发端口并绕过代理，方便命令行一键切路或跑自动化回归。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '授权 Shizuku 并扫描设备拓扑',
        detail:
          '枚举当前在线的全部输入输出端点与系统媒体策略现状，设备断开时保留提示而非静默乱跳。',
      },
      {
        step: '02',
        title: '切换全局媒体输出或局部测试端点',
        detail: '一键切换全局媒体首选设备，或展开高级选项单独指定听筒、蓝牙通话通道做局部试音。',
      },
      {
        step: '03',
        title: '发声与录音环回双重核验',
        detail: '触发测试音或 4 秒录音回放，交叉核对策略读回值与系统实时观测到的实际音频端点。',
      },
      {
        step: '04',
        title: '一键恢复或退出自动交还',
        detail: '切回「跟随系统」或退出应用即释放路由租约，还原初始系统配置。',
      },
    ],
    techStack: [
      'Kotlin & Jetpack Compose',
      'Shizuku API & AIDL UserService',
      'IAudioService & AudioProductStrategy',
      'AudioTrack / AudioRecord',
      'NanoHTTPD Loopback Server',
      'Python 3 CLI & ADB Forward',
    ],
    architecture: [
      {
        title: '特权 UserService 与 Binder 死亡自动回滚',
        detail:
          'SystemMediaRouter 在 Shizuku 进程内匹配 USAGE_MEDIA 对应的 AudioProductStrategy，并对调用方 token 绑定 DeathRecipient，确保异常退出时服务端自动恢复原策略。',
      },
      {
        title: '幂等且不污染外部改动的路由租约',
        detail:
          'MediaRouteLease 记录首次修改前的 original 基线与己方写入集合 owned，仅当系统当前值仍在 owned 内才执行还原，从根源避免覆盖第三方程序的新路由。',
      },
      {
        title: 'UI 与 CLI 共享单一可观察状态',
        detail:
          'RouteState 统一管理设备列表、特权超时与试音状态，界面与本机 HTTP 接口共享同一状态机并清晰区分策略读回与实际发声设备。',
      },
    ],
    usageNote:
      '支持 Android 8.0+，免 Root；仅本 App 试音无需特权，切换全局媒体或录音路由需授权 Shizuku（重启后需重新激活）。',
    related: ['codec', 'moontone', 'voice', 'purelisten'],
  },

  zoom: {
    eyebrow: 'macOS 窗口双击缩放丝滑增强',
    motif: 'glass',
    specs: [
      { label: '解决痛点', value: '消除 Chromium / Electron 缩放重排卡顿' },
      { label: '追踪频率', value: 'SkyLight SLSGetWindowBounds (~10µs · 180 Hz)' },
      { label: '动画机制', value: '全屏透明 Overlay 跟随系统原始时长与曲线' },
      { label: '系统权限', value: '仅需屏幕录制（免辅助功能 · 不写盘）' },
    ],
    highlights: [
      {
        badge: '原生手感',
        title: '100% 保留系统原始缩放时长与缓动曲线',
        detail:
          '不篡改 NSWindowResizeTime 或关闭动画，而是以全屏透明覆盖层冻结窗口与下方背景，逐帧贴合真实窗口边框变化，丝滑且完全忠于 macOS 原生节奏。',
      },
      {
        badge: '三种策略',
        title: '默认「内容稳态不缩放」与多模式切换',
        detail:
          '内置位图缩放、Core Animation 合成缩放，以及默认的「原内容稳态保持 + 底色填充扩展区 + 结束柔和淡入」三种策略，菜单栏随切随生效。',
      },
      {
        badge: '首击预取',
        title: '保留毛玻璃外观与双击瞬间无感预盖',
        detail:
          '支持屏幕合成抓取以保留半透明侧栏与毛玻璃；首击标题栏即预取窗口下方背景并在双击瞬间无感预盖，消除缩放起手前的跳帧与错位。',
      },
      {
        badge: '零侵入',
        title: '纯 Swift 零依赖，不注入任何外部进程',
        detail:
          '通过全局 NSEvent 鼠标监视感知标题栏双击，无需辅助功能或输入监控权限，所有窗口与背景快照仅驻留内存从不落盘。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '首击预取背景与双击捕获画面',
        detail: '首击标题栏提前缓存下方桌面背景，双击瞬间截取目标窗口当前清晰画面。',
      },
      {
        step: '02',
        title: '180 Hz 轮询捕获缩放起手',
        detail:
          '高频轮询目标窗口边界变化，确认系统开始缩放（自动跳过全屏窗与减弱动态效果）后立即铺设覆盖层。',
      },
      {
        step: '03',
        title: '逐帧贴合系统真实形变',
        detail:
          '遮蔽后台异步重排的网页内容，按当前策略（稳态填底或 GPU Lanczos 清晰度增强缩放）紧跟窗口边框。',
      },
      {
        step: '04',
        title: '稳定判定后柔和淡出交回',
        detail:
          '窗口边界连续 3 帧稳定即判定缩放结束，按设定时长柔和淡出覆盖层，呈现排版完成的原生画面。',
      },
    ],
    techStack: [
      'Swift & AppKit',
      'CoreGraphics',
      'Core Animation (CALayer)',
      'SkyLight Private API (dlopen)',
      'Core Image Lanczos & Unsharp',
      'NSEvent Global Monitor',
    ],
    architecture: [
      {
        title: '10 微秒 SkyLight 追踪与公开 API 自动降级',
        detail:
          'WindowPoller 动态解析 SLSMainConnectionID 与 SLSGetWindowBounds 实现 ~10 µs 边界读取支撑 180 Hz 跟随；若未来系统移除私有符号则无缝回退至 CGWindowListCopyWindowInfo。',
      },
      {
        title: '五态生命周期引擎与零进程注入',
        detail:
          'ZoomEchoEngine 以 idle → capturing → watching → overlaying → fading 状态机管理透明浮动覆盖窗（ignoresMouseEvents），全程无代码注入、无事件吞噬。',
      },
      {
        title: '按应用类型过滤与精细参数可调',
        detail:
          '支持一键限定仅对 Chromium / Electron 应用生效，并通过 UserDefaults 开放淡出时长、圆角羽化、预盖与 GPU 锐化微调项。',
      },
    ],
    usageNote:
      '支持 macOS 14+，唯一需要的权限是「屏幕录制」（授权后需重启应用），无需辅助功能权限，所有截图仅存内存不落盘。',
    related: ['glass', 'lidsleep', 'perf', 'purelisten'],
  },

  awake: {
    eyebrow: '开发调试自动常亮与黑屏防烧',
    motif: 'mixer',
    specs: [
      { label: '触发方式', value: 'USB 主机枚举 + 无线 ADB 入站会话' },
      { label: '写入通道', value: '系统权限直写 + Shizuku Shell 双通道' },
      { label: '退出还原', value: '连接前原值快照精确回写（含缺省删键）' },
      { label: '屏幕保护', value: '一键纯黑防烧屏界面（隐藏系统侧边把手）' },
    ],
    highlights: [
      {
        badge: '免疫误报',
        title: '精准区分电脑 USB 与普通充电头',
        detail:
          '联合供电状态与 USB_STATE 主机枚举信号判定有线连接，解决部分厂商 ROM 把连电脑误报为 AC 充电的问题，插充电头或充电宝绝不误触发。',
      },
      {
        badge: '无线感知',
        title: '精准检测电脑无线 ADB 连入与无缝交接',
        detail:
          '经 Shizuku 周期分析 netstat 监听端口的非回环 ESTABLISHED 入站会话并做 2 次连入 / 3 次断开去抖；有线优先，拔线后若无线仍在连接则平滑接管。',
      },
      {
        badge: '全场景常亮',
        title: '有线/不插电无线全覆盖，断开原样回写',
        detail:
          '有线写 stay_on_while_plugged_in；不插电无线调试自动拉长熄屏超时并将亮度降至安全最低值 1，断开连接后按连接前快照逐项原样恢复。',
      },
      {
        badge: '黑屏防烧',
        title: '通知栏一键纯黑防烧屏与防误触界面',
        detail:
          '开发模式激活时通知栏自动提供黑屏入口，保持亮屏调试同时全黑护屏、隐藏系统栏与侧边栏把手，拔线或断开调试后自动退出黑屏。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '一次性授予设置权限或 Shizuku',
        detail:
          '通过 adb 授出 WRITE_SECURE_SETTINGS / WRITE_SETTINGS（或直接授权 Shizuku 兜底）并启动静音常驻服务。',
      },
      {
        step: '02',
        title: '连上电脑自动快照并切换低亮常亮',
        detail:
          '检测到有线枚举或无线 ADB 入站后，保存原亮度、自动亮度与熄屏设置并立即应用常亮策略。',
      },
      {
        step: '03',
        title: '按需开启通知栏黑屏护屏模式',
        detail: '长时间挂机跑日志或自动化测试时点开纯黑界面，防止 OLED 烧屏与意外触碰。',
      },
      {
        step: '04',
        title: '断开后自动退出黑屏并还原原值',
        detail: '拔线或无线断开去抖完成后，将全部系统设置原样写回连接前状态。',
      },
    ],
    techStack: [
      'Kotlin & Android SDK',
      'Foreground Service & Dynamic Receiver',
      'Shizuku API & AIDL ShellService',
      'Settings.Global / System Dual Writer',
      'USB_STATE & netstat 入站分析',
    ],
    architecture: [
      {
        title: '分表混用的双通道设置写入器',
        detail:
          'Writers 针对 Settings.Global 与 Settings.System 分别检测原生权限，充足时直写 ContentResolver，不足时无缝回落 Shizuku AIDL Shell 执行，互不阻塞。',
      },
      {
        title: '互斥三态机与厂商后台策略适配',
        detail:
          '在常驻前台服务内动态注册广播以规避 HyperOS 拦截静态电源广播；DevModeController 以严格互斥的 NONE / WIRED / WIFI 状态机驱动切换并钳制最低亮度为 1 防止写 0 熄屏。',
      },
      {
        title: '无出站干扰的无线 ADB 入站判定',
        detail:
          'WirelessMonitor 先收集通配地址 LISTEN 端口集合，再匹配本端命中该集合且远端非回环的 ESTABLISHED 连接，天然排除手机自身出站临时端口误报。',
      },
    ],
    usageNote:
      '支持 Android 8.0+，免 Root；有线模式可仅靠 adb 一次性授权运行，无线 ADB 入站检测依赖 Shizuku；在 HyperOS/MIUI 建议开启自启动与无限制省电。',
    related: ['route', 'codec', 'notice', 'lidsleep'],
  },

  perf: {
    eyebrow: '免 Root 苹果芯片降频与热压力遥测',
    motif: 'blueprint',
    specs: [
      { label: '核心指标', value: '性能核频率上限损失 · P/E 有效频率 · 热压力' },
      { label: '底层采样', value: 'IOReport DVFS + IOHID PMU 温度 + IOAccelerator' },
      { label: '运行方式', value: 'macOS 菜单栏常驻（免 Root · 无守护进程）' },
      { label: '自动化', value: 'PerfLimit --dump 秒级 JSON 遥测输出' },
    ],
    highlights: [
      {
        badge: '降频量化',
        title: '直击 Apple Silicon 性能核频率上限损失',
        detail:
          '结合 IOReport 驻留计数与设备树 DVFS 频率表，在性能核簇持续满载窗口标定真实观测上限，与硬件峰值对比直接算出降频损失百分比及近 5 分钟曲线。',
      },
      {
        badge: '免 Root 全栈',
        title: '零管理员权限汇聚温控、功耗与内存压力',
        detail:
          '无需 sudo 或后台守护进程，用户态即可同步读取 PMU die 封装温度、热压力等级、Mach CPU 增量、整机及 CPU/GPU 功耗与系统内存压力。',
      },
      {
        badge: '进程归因',
        title: '按应用包聚合进程与后台偷跑主动告警',
        detail:
          '自动合并同应用包的辅助进程，支持按 CPU、驱动级 GPU 忙碌率或物理内存排序；后台程序持续高耗或在内存紧张时占满内存会主动提醒，支持安全退出。',
      },
      {
        badge: '双模交付',
        title: 'Liquid Glass 四页签弹窗 + 无头 JSON CLI',
        detail:
          '菜单栏划分概览、硬件、进程、诊断四页签（macOS 26+ 原生液态玻璃交互，旧版优雅适配）；命令行传入 --dump 可每秒输出结构化 JSON 供脚本采集。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '菜单栏零权限启动并载入 DVFS 表',
        detail: '以 LSUIElement 常驻状态栏，读取设备树频率档位并订阅 IOReport 核心驻留通道。',
      },
      {
        step: '02',
        title: '重载窗口标定真实频率上限',
        detail:
          '性能核簇连续 3 帧活跃度 ≥80% 时提取 15 秒窗口最高可达档位，算出真实降频损失率并绘制走势。',
      },
      {
        step: '03',
        title: '多维排查温控、功耗与置顶诊断',
        detail:
          '在硬件页对照 P/E 核频率与温度参考线，在诊断页快速查看已按紧急度置顶的限频或内存压力原因。',
      },
      {
        step: '04',
        title: '定位高耗进程或脚本采集遥测',
        detail:
          '在进程页直接定位后台高占 CPU/GPU 应用并安全退出，或以 --dump 输出秒级 JSON 做基准对比。',
      },
    ],
    techStack: [
      'Swift / SwiftUI & SwiftPM',
      'IOReport Private Framework',
      'IOKit Device Tree (DVFS)',
      'IOHIDEventSystemClient (PMU tdie)',
      'IOAccelerator Per-Process GPU',
      'Mach Host CPU Counters',
    ],
    architecture: [
      {
        title: '自适应低开销温度采样节流',
        detail:
          'TemperatureSampler 经 dlopen 绑定 IOHIDEventSystemClient 采集 PMU tdie 封装温度，采用「低温慢采、逼近温度墙快采」的缓存策略，将自身空闲开销压至趋近于零。',
      },
      {
        title: '重载窗口去噪防轻载误报',
        detail:
          'CapTracker 仅在连续满载帧触发频率上限标定并短暂保持已确认观测，避免系统轻载自动节能降频被误判为热节流。',
      },
      {
        title: '免 Root 遍历驱动注册表归因进程 GPU',
        detail:
          'GPUProcessSampler 递归扫描 IOAccelerator 下的 IOUserClientCreator 与 accumulatedGPUTime 队列计数做时间差分，在纯用户态下实现逐进程 GPU 负载排行。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；支持 macOS 13+（macOS 26+ 启用液态玻璃），全程免 Root 且无守护进程；DVFS 与 PMU 温度面向 Apple Silicon，非兼容机型自动降级展示可用指标。',
    related: ['lidsleep', 'zoom', 'purelisten', 'liquid'],
  },

  lidsleep: {
    eyebrow: '任务感知的 macOS 智能合盖睡眠',
    motif: 'mist',
    specs: [
      { label: '底层接管', value: 'IOKit kPMSetClamshellSleepState (Sel 12)' },
      { label: '判定依据', value: '全系统防休眠断言 + 外屏与供电态' },
      { label: '睡眠保障', value: 'IOPMSleepSystem + pmset 超时兜底' },
      { label: 'Agent 桥接', value: 'AI 编程代理生命周期防休眠 Hook' },
    ],
    highlights: [
      {
        badge: '任务感知',
        title: '合盖不杀后台长任务，跑完自动安全入睡',
        detail:
          '接管系统合盖睡眠并实时扫描全系统防休眠断言：合盖时若有构建、下载或 AI Agent 任务运行则熄屏续跑，待所有任务释放锁后按设定延迟自动睡眠。',
      },
      {
        badge: '桌面退让',
        title: '外接屏供电自动退让，保留原生 Clamshell',
        detail:
          '自动识别外接显示器（含虚拟屏）与电源连接状态，桌面合盖模式完全不干涉交回系统原生管理，拔离扩展坞后再平滑恢复接管。',
      },
      {
        badge: '细粒控制',
        title: '应用忽略清单、可调延迟与临时保活',
        detail:
          '菜单栏实时显示正在阻止睡眠的进程并可一键忽略常驻应用；支持自定义释放后延迟或跟随显示器关闭时长，并提供「始终 / 仅外接电源」保活开关。',
      },
      {
        badge: 'Agent 联动',
        title: '内置 AI 编程代理生命周期防休眠桥接',
        detail:
          '配套脚本将 Codex CLI、ZCode、Antigravity 等本地编程代理的工作会话无感转为标准系统 PreventUserIdleSystemSleep 断言，合盖也能安心让 Agent 跑完自动休眠。',
      },
    ],
    workflow: [
      {
        step: '01',
        title: '接管非外屏状态下的合盖策略',
        detail:
          '按 0.5 秒周期监测 AppleClamshellState、外接屏与电源状态，非外屏供电时接管原生合盖即睡。',
      },
      {
        step: '02',
        title: '合盖串行熄屏并扫描有效持锁',
        detail:
          '合盖后立即关闭内建屏幕并过滤系统簿记锁与忽略应用，存在有效任务锁时暂缓入睡并发送提示。',
      },
      {
        step: '03',
        title: '任务清空后单调时钟倒计时入睡',
        detail:
          '全部持锁释放后经 ContinuousClock 倒计时并在到期前二次复核状态，随即安全触发系统睡眠。',
      },
      {
        step: '04',
        title: '开盖瞬时唤醒与退出强制还原',
        detail: '开盖通过用户活动断言即时点亮内建屏幕；停用或退出时务必恢复 macOS 原生合盖策略。',
      },
    ],
    techStack: [
      'Swift 6.2 & SwiftUI (MenuBarExtra)',
      'IOKit IOPMrootDomain UserClient',
      'IOPMCopyAssertionsByProcess',
      'CoreGraphics Display & Battery API',
      'SMAppService Login Items',
      'Python 3 libproc / IOKit Hook Bridge',
    ],
    architecture: [
      {
        title: '直调 XNU 电源管理 UserClient 与安全归还',
        detail:
          'ClamshellControl 经 IOConnectCallScalarMethod Selector 12 控制内核合盖睡眠状态并周期重申；退出或停用时强制写回 0 还原系统默认策略，不留残余状态。',
      },
      {
        title: '单调时钟状态机与防并发睡眠兜底',
        detail:
          'LidSleepCycle 基于 ContinuousClock 严格管理五态迁移免疫系统校时跳变；SleepController 对 IOPMSleepSystem 设 8 秒超时，失败后二次复核再回落 pmset sleepnow。',
      },
      {
        title: 'PID 防复用与无阻塞 Agent 断言桥',
        detail:
          'agent-activity.py 以 libproc 的 (pid, start_sec, start_usec) 三元组校验宿主存活，由独立轻量 worker 通过 ctypes 持锁，宿主崩溃自动释放且 Hook 失败绝不阻塞代理。',
      },
    ],
    usageNote:
      '本地项目（尚未公开发布仓库）；面向 macOS 26+ 普通用户态运行，无需 Root 或辅助功能权限，可按需运行配套脚本接入本地 AI 编程工具。',
    related: ['perf', 'zoom', 'memorie', 'awake'],
  },
}
