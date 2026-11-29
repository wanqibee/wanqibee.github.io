# 毕婉琪的学术主页

基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) 的 Jekyll 学术主页。

## 内容维护

- `_pages/about.md`：个人简介、研究方向、学术成果、项目经历和联系方式。
- `_config.yml`：网站标题、公开邮箱、语言和发布路径。
- `_data/navigation.yml`：顶部导航，与正文各节的 `id` 对应。
- `images/wanqi-bi.jpeg`：从提供的简历提取的个人照片。
- `assets/css/homepage.css`：中文排版与响应式布局。

教育背景仅在个人简介中简要说明，不设教育经历栏目。未提供论文全文与学术平台链接时，不显示空按钮或示例链接。原始简历不包含在网站中。

## GitHub Pages

当前仓库为 `BBBbbbeee/wanqibee.github.io`，按项目站点配置：

```yaml
url: "https://bbbbbbeee.github.io"
baseurl: "/wanqibee.github.io"
```

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，发布来源为 **main / (root)**，保存后等待构建完成。具体在线地址以 Pages 显示的地址为准。

仓库名中的 `wanqibee.github.io` 不会自动成为网站域名。若将仓库改名为与 GitHub 用户名对应的 `BBBbbbeee.github.io`，需同时将 `baseurl` 改为空字符串。无需为本次修改更改仓库名。

## 本地运行

安装 Ruby 和 Bundler 后运行：

```sh
bundle install
bundle exec jekyll serve
```

以终端显示的本地地址为准。GitHub Pages 会按照原生 Jekyll 流程构建此仓库。

Google Scholar 引用统计默认不启用。如以后需要使用，可添加自己的 Scholar ID，再将仓库变量 `ENABLE_GOOGLE_SCHOLAR` 设置为 `true`。

## 致谢

保留原模板 LICENSE。原模板基于 Minimal Mistakes、AcademicPages 等开源项目。
