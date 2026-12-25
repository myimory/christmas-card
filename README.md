# 🎄 圣诞老人失踪了 · 互动电影感圣诞贺卡（小范专属版）

一款适配**手机竖屏 / 微信浏览器 / 电脑端**的 3D 动画电影风互动圣诞贺卡网页。

## ✨ 功能亮点
1. **电影感悬疑开场**：宫崎骏手绘风雪夜空雪橇 + 缓慢推进动画 + 飘雪特效 + 神秘纸条。
2. **高难度雪夜广场寻人小游戏**：150+ 小路人 + 假扮圣诞老人/麋鹿/雪人/人形圣诞树干扰彩蛋，圣诞老人藏在石拱门边缘只露半个身子，支持手机**单指拖拽 + 双指捏合缩放（最高 5.5 倍）**。
3. **隐藏 3D 星尘圣诞树彩蛋**：点击画面中的圣诞树，即可全屏点亮 3D 粒子圣诞树（支持拖动环视、点击放烟花、配乐与章节切换；返回后自动接续寻人计时）。
4. **原生音乐盒 BGM 与音效**：纯 Web Audio API 合成，无需外链音频，打开即响，支持一键静音。
5. **找到后解锁祝福 + 一键生成祝福卡**：镜头聚焦石拱门里的圣诞老人、彩带绽放、显示用时与小范的祝福，并支持**长按保存高清祝福卡**到手机相册。

### 开源致谢
* 内置 3D 粒子圣诞树彩蛋（`stardust-tree.html`）来自开源项目 [15651345445/stardust-christmas](https://github.com/15651345445/stardust-christmas)（基于 [heydongai/stardust-christmas](https://github.com/heydongai/stardust-christmas)，MIT License）。

---

## 🚀 免费部署成手机可打开的链接（3 种方式任选）

整个项目是**纯静态网页**（无后端、无需服务器），直接把整个 `christmas-card-2026` 文件夹上传即可！

### 方式一：Cloudflare Pages（推荐，国内手机与微信打开速度快）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 左侧进入 **Workers 和 Pages** → **创建** → **Pages** → **直接上传（Upload assets）**。
3. 给项目起个名字（例如 `christmas-xiaofan`），把 `christmas-card-2026` 文件夹拖进去上传。
4. 点击 **部署站点**，几秒钟后就会生成一个 `https://xxx.pages.dev` 链接，直接发给朋友即可！

### 方式二：Vercel
1. 安装或登录 [vercel.com](https://vercel.com/)。
2. 将本文件夹推到 GitHub 仓库后在 Vercel 导入，或在本地终端运行 `npx vercel` 一键发布。

### 方式三：GitHub Pages
1. 在 GitHub 新建一个公开仓库（如 `christmas-card-2026`）。
2. 上传本目录下的 `index.html`、`style.css`、`app.js` 和 `assets/` 文件夹。
3. 进入仓库 **Settings → Pages**，Source 选择 `Deploy from a branch`，Branch 选 `main` / `/ (root)`，保存后等待约 1 分钟即可访问 `https://<你的用户名>.github.io/christmas-card-2026/`。
