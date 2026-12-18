# Lugwig Zhang — Academic Homepage

一个纯静态的英文个人学术主页：深色底 + 紫色强调色，左侧固定侧边栏（头像、导航、邮箱），右侧单页滚动内容，适配桌面与手机。

## 目录结构

```
index.html              页面全部内容（所有文字都在这里修改）
assets/
  css/fonts.css         本地字体声明（Inter / JetBrains Mono，离线可用）
  css/style.css         全部样式（配色变量在 :root 顶部）
  js/main.js            交互：滚动高亮、移动端抽屉菜单、滚动进度条、复制邮箱、淡入动画
  fonts/                两个变量字体文件
  img/avatar.jpg        裁剪压缩后的头像（720×720）
README.md               本说明
```

## 本地预览

直接双击 `index.html` 即可；或在本目录运行：

```bash
python3 -m http.server 8000
```

然后浏览器打开 `http://localhost:8000`。

## 如何补充内容

所有板块都预留了模板，打开 `index.html` 搜索 `TEMPLATE` 就能找到对应位置的注释示例，按示例粘贴即可。

| 板块 | 现状 | 补充方式 |
| --- | --- | --- |
| About（首页） | 已有简介 | 直接改 `.hero-copy` 里的两段文字 |
| Research | 主方向卡片 + 3 个占位小卡片 | 把 `.card--template` 小卡片改成真实方向；不需要就删掉 |
| Publications | 空状态提示 | 用注释里的 `.pub-list` 结构替换 `.empty` |
| News | 空状态提示 | 用注释里的 `.timeline` 结构替换 `.empty` |
| Teaching | 空状态提示 | 用注释里的 `.info-card` 结构替换 `.empty` |
| Awards & Honors | 空状态提示 | 用注释里的 `.award-list` 结构替换 `.empty` |
| Academic Service | 空状态提示 | 用注释里的 `.service-list` 结构替换 `.empty` |
| Contact | 邮箱 + 所在地 | 在 `.contact-grid` 里按注释加链接卡片（Google Scholar、GitHub、ORCID 等） |

如果某个板块暂时不打算放内容，可以直接把整个 `<section id="...">…</section>` 删掉，再把侧边栏 `.nav` 里对应的 `<a class="nav-link" ...>` 删掉即可。

## 修改配色

`assets/css/style.css` 顶部的 `:root` 变量：

- `--bg` 页面背景
- `--accent` / `--accent-2` / `--accent-deep` 紫色强调色
- `--text` / `--text-2` / `--muted` 文字层级

## 部署

纯静态站点，把整个目录上传即可：

- **GitHub Pages**：新建仓库，推送这些文件，在 Settings → Pages 选择分支根目录。
- **Cloudflare Pages / Netlify / Vercel**：直接拖拽本目录，无需构建命令。
