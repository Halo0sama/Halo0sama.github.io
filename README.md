# Halo0sama · 个人作品集

> **🌐 在线访问：[https://halo0sama.github.io](https://halo0sama.github.io)**
>
> *Engineering never lies.* —— 收录云雀系列、音频与系统工具、游戏与物理模拟、视觉与硬件实验共 **30 件作品**（含 **16 个公开仓库**），每件作品均配备专属交互展台与直达链接。

<p align="center">
  <a href="https://halo0sama.github.io">
    <img src="docs/desktop.png" alt="Halo0sama 个人作品集桌面端预览" width="100%" />
  </a>
</p>

## 站点亮点

- **五段式定制首页**：按真实提交活跃度精选的代表作焦点、以「云雀」为中枢的轨道星座、暗夜街机风游戏大厅、裸图标双排工具工作台、视觉硬件实验画廊，以及可按分类 / 公开状态即时筛选的完整目录。
- **30 页一作一交互展台**：拒绝大段文字说明，为全部 30 件作品定制了零外部依赖的前端交互展台——包括直接可玩的 160×100 落沙物理元胞自动机、三反弹激光迷宫、25 据点要塞战术雷达、16 kHz VAD 实时声波台、Hi-Fi 黑胶独占链路、逐行液态玻璃折射、双 Canvas 擦雾水波、8 柱电湿润液柱与 40 kHz 超声驻波腔。
- **纯静态零运行时依赖**：使用 Astro + TypeScript 构建，图标、字体、截图与画廊资源全部随静态产物打包；内置全文快捷键搜索（`/` 或 `⌘/Ctrl + K`）、日间/夜间双主题与全断点响应式布局（`320px – 1920px`）。

## 作品分区直达

| 分区 | 数量 | 直达链接 |
| --- | :---: | --- |
| 云雀系列（AI 语音助理 / 中枢 / 眠钟 / 快递 / 灵感 / 知序） | 6 | [查看云雀系列](https://halo0sama.github.io/?category=skylark#projects) |
| 实用工具（Hi-Fi 音频 / macOS 效率 / Android Shizuku / 浏览器扩展） | 13 | [查看实用工具](https://halo0sama.github.io/?category=tools#projects) |
| 游戏与物理（落沙实验室 / 坦克对战 / MC 破高与迭代器 / 歌词 HUD） | 7 | [查看游戏分区](https://halo0sama.github.io/?category=games#projects) |
| 创意与硬件实验（雾境彼岸 / 液光选读 / 液光律动 / 超声悬浮） | 4 | [查看创意实验](https://halo0sama.github.io/?category=lab#projects) |

## 本地开发与校验

需要 Node.js 22+（首次安装依赖运行 `npm ci`）：

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器（`http://localhost:4321`） |
| `npm run check` | 运行 Astro 与 TypeScript 类型检查 |
| `npm run build` | 输出静态站点到 `dist/` |
| `npm run preview` | 本地预览构建产物 |
| `npm test` | 构建并用本机 Chrome 执行全站 33 页端到端自动化验收 |
| `npm run format` | 使用 Prettier 格式化源码 |

## 扩展新作品

1. 在 [src/data/projects.ts](src/data/projects.ts) 添加项目条目（`collection` 可选 `skylark` / `tools` / `games` / `lab`，未开源项目省略 `repo` 即可自动标记「未发布」）。
2. 在 [src/data/identity.ts](src/data/identity.ts) 与 [src/data/dimensions.ts](src/data/dimensions.ts) 注册图标和预览图尺寸，在 `src/data/details/` 补充参数规格与技术栈。
3. 在 `src/components/showcases/<id>.astro` 编写专属交互展台，并在 [ShowcaseHost.astro](src/components/showcases/ShowcaseHost.astro) 中注册。
4. 运行 `npm run check && npm test` 确认全部页面无报错、无溢出，推送至 `main` 后将由 GitHub Actions 自动部署至 [https://halo0sama.github.io](https://halo0sama.github.io)。

## 素材与许可

- 图标、预览图与字体来源见 [docs/assets.md](docs/assets.md)，内置字体（Jersey 10、Fusion Pixel 12px Proportional SC）遵循 OFL 协议（见 `public/licenses/`）。
- 站点源码基于 [MIT License](LICENSE) 开源。
