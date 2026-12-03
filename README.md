# callmejie6.github.io

个人主页，部署在 <https://callmejie6.github.io/>。纯静态 HTML / CSS / JS，无构建步骤，GitHub Pages 从 `main` 分支根目录直接发布（`.nojekyll` 关闭 Jekyll 处理）。

## 目录

```text
index.html            主页：简介、文章列表、项目
404.html              GitHub Pages 自动使用的 404 页
favicon.svg
assets/site.css       全站共用样式（主页 + 站内文章）
assets/site.js        深浅色、中英切换、文章目录高亮
blogs/_template.html  站内文章模板
blogs/<slug>.html     站内文章
```

## 新增一篇站内文章

1. 复制模板：`blogs/_template.html` → `blogs/<slug>.html`（slug 用小写英文和连字符）。
2. 修改 `<title>`、`description`、日期、标题、导语和正文；删掉 `<meta name="robots" content="noindex">` 这一行。
   - 只写中文：正文元素不加 `data-i18n` 属性即可，切到 EN 时照常显示。
   - 不需要目录：删掉整个 `<aside class="ar-toc">`。
3. 在 `index.html` 的文章列表里，复制一个 `<li class="post">` 放到最上面，改日期、标题、一两句介绍和链接（`href="blogs/<slug>.html"`）。站内文章的 `post-meta` 可以留空或写标签。

## 收录其他仓库的项目博客

项目仓库自己开 GitHub Pages（例如 `docs/` 目录）后，地址是 `https://callmejie6.github.io/<repo>/`。在 `index.html` 文章列表加一条，`post-meta` 写「项目博客」和代码链接；需要的话在「项目」区也加一条。

## 需要替换的占位

在 `index.html` 里搜索 `EDIT`：

- 简介：两段 `intro-bio`（中文、英文各一段）。
- 邮箱：去掉 Email 那一行的注释，填入地址。
- 头像：把图片放到 `assets/avatar.jpg`，再把 `<span class="avatar">C</span>` 换成 `<img class="avatar" src="assets/avatar.jpg" alt="callmejie6">`。

## 与子项目博客同步主题和语言

所有页面在同一域名下，共用两个 `localStorage` 键：

| 键 | 值 |
| --- | --- |
| `inkling-blog-theme` | `light` / `dark`，未设置时跟随系统 |
| `inkling-blog-lang` | `zh` / `en`，未设置时为中文 |

每个页面 `<head>` 里有一段内联脚本，在渲染前读取这两个键，避免切换后打开新页面时闪白或闪错语言。新页面（包括其他仓库的项目博客）只要沿用同样的键名和这段脚本，就会自动保持一致。

## 本地预览

```bash
python -m http.server 8000
```

打开 <http://localhost:8000/>。`404.html` 使用根路径引用资源，需要通过本地服务器访问。

## 发布

```bash
git add -A
git commit -m "post: <slug>"
git push
```

推送后一两分钟内 GitHub Pages 会更新。
