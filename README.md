<p align="center">
  <img src="https://blog.imkka.cn/themes/geek-blog/assets/logo/favicon-192.png" width="96" alt="GeekBlog Logo">
</p>

<h1 align="center">GeekBlog</h1>

黑白灰紧凑卡片风格的 Halo 博客主题。**轻量简洁、没有复杂配置**：装上就能用，设置全是开关和填空，不填不显示；内置封面生成工具，写文章顺手出封面。

![Halo >= 2.26.0](https://img.shields.io/badge/Halo-%3E%3D2.26.0-171717?style=flat-square)
![License MIT](https://img.shields.io/badge/License-MIT-52525b?style=flat-square)
![Version 1.3.0](https://img.shields.io/badge/Version-1.3.0-171717?style=flat-square)

[🌐 预览站点](https://blog.imkka.cn) · [🛒 Halo 应用市场](https://www.halo.run/store/apps/app-k9i81qmj) · [更新日志](CHANGELOG.md) · [反馈问题](https://github.com/imkkaCN/geek_blog_theme/issues) · [💬 QQ 群【Geek | 极客】](https://qm.qq.com/q/5U9ijvYc6s)

---

## ✨ 特性

- 🎨 **黑白灰视觉** — 主色只用黑白灰，其他颜色仅作小点缀；紧凑等高卡片，菜单式圆角按钮
- 🌗 **深浅双模式** — 跟随系统 / 深色 / 浅色，可关闭切换强制配色；Logo、favicon 深浅双版本，theme-color 跟随配色、支持添加到主屏幕
- 🔐 **登录页接管** — 主题渲染登录页，登录方式可配置：本地表单 / SSO 优先（本地折叠兜底）/ 仅 SSO；注册页表单默认展开，字段与逻辑对齐 Halo 原生
- 👤 **关于我页面** — 资料卡、技术栈、项目卡片、GitHub 贡献日历，区块可开关、内容全在主题设置里填
- 📝 **沉浸式阅读** — 文章目录滚动高亮、手机悬浮目录、阅读进度、代码复制、标题锚点、图片灯箱与图注、文末相关文章与版权声明、更新时间
- 🧭 **导航与抽屉** — 顶栏毛玻璃、菜单图标与子菜单、移动端抽屉、用户菜单、Ctrl/Cmd + K 快捷搜索
- 🔗 **友链与朋友圈** — 友链分组与在线申请、RSS 朋友圈自定义页面、瞬间页面适配
- 📊 **首页与页脚** — 头图统计可点击、分类筛选（显示数量可配，超出收进「更多」）、置顶区、侧边栏分类与标签云、RSS 入口；页脚菜单、友链、服务状态原生渲染
- 🧩 **插件自动降级** — 搜索、评论、链接等插件未安装时对应入口自动隐藏，不报错
- 🎛️ **配置简单** — 设置全是开关和填空，没有复杂选项；域名、社交账号、状态接口等专属内容默认全空，装上填自己的，不填不显示
- 🪶 **轻量** — 原生模板结构、无构建步骤、无第三方请求（默认），插件未装自动降级
- 🖼️ **便捷封面生成** — 主题内置封面工具：填关键词、选图标，1200×630 一键出图，登录后台可直接上传附件，不用再开设计软件

## 📸 预览

**首页（桌面端）** — 头图统计、分类筛选、等高卡片

![首页桌面端](screenshots/home-desktop.png)

**关于我** — 资料卡 / 技术栈 / 项目 / GitHub 贡献日历

![关于我页面](screenshots/about-desktop.png)

**手机端** — 首页 / 文章页（悬浮目录）/ 登录页（SSO 优先，本地表单折叠兜底）

<p align="center">
  <img src="screenshots/home-mobile.png" width="260" alt="首页手机端" />
  <img src="screenshots/post-mobile.png" width="260" alt="文章页手机端" />
  <img src="screenshots/login-mobile.png" width="260" alt="登录页手机端" />
</p>

**封面生成工具** — 填关键词、选图标，大字 + 玻璃图标板一键出图

![封面生成工具](screenshots/cover-tool.png)

**页脚** — 菜单 / 友链 / 服务状态

![页脚](screenshots/footer.png)

## 🚀 安装

要求 Halo >= 2.26.0（在 2.28.1 上验证）。

> ⚠️ **不要启用 Shiki 代码高亮插件**：它会模糊非聚焦代码行导致代码不可读。主题已自带代码高亮、语言标签与复制按钮，无需额外插件。

1. 在 [Halo 应用市场](https://www.halo.run/store/apps/app-k9i81qmj) 安装，或在 Halo Console「外观 → 主题 → 安装主题」上传主题压缩包并启用。
2. 到「主题 → GeekBlog → 设置」按需填写；站点 Logo、站名、菜单用 Halo 系统设置与后台菜单。
3. 朋友圈 / 关于我：新建独立页面，自定义模板分别选择「朋友圈」「关于我」。

<details>
<summary>主题设置要点（点开看）</summary>

- **样式 / 顶栏**：默认配色、密度、圆角、背景网格；菜单图标、搜索、深浅切换、登录方式与 SSO 文案/地址、账号管理链接。
- **首页 / 文章**：头图与一言、公告、置顶、分类筛选、布局与侧边栏；目录、进度、字数、代码复制、作者卡、评论。
- **社交链接**：头图与页脚图标开关，链接逐条添加，支持预置品牌图标与自定义图标。
- **页脚 / 友链**：服务状态 JSON、备案号、底部菜单、友情链接；友链申请邮箱与本站简介。
- **关于**：资料卡、技术栈、项目列表、GitHub 用户名、正文位置，各区块可开关。
- **工具**：内置封面图生成页；菜单项与分类图标在后台对应编辑页配置。

升级：上传新版主题包覆盖安装，设置不丢失；设置表单有变化时在主题详情页「重载主题配置」。卸载：切换其他主题后删除即可，不影响站点数据。

</details>

## 🔒 隐私说明

默认不向第三方发请求：访问统计、状态接口、一言接口、GitHub 贡献日历都是可选配置，默认关闭/留空即不请求。访问统计默认关闭，主题不内置任何统计服务、不向作者服务器发送数据；站长在「功能 → 访问统计」开启并填写自选统计服务（如自托管 Umami）的脚本地址与 Website ID 后，前台页面才会加载该脚本，访客浏览器会向所填统计服务发送页面访问数据（通常含访问页面、来源、浏览器/设备信息及 IP，具体以该服务为准）；关闭开关或清空脚本地址/Website ID 即停止加载，站长启用时应在自己站点隐私说明中披露。封面生成工具字体为主题包内自托管资源，不请求 Google Fonts；设置页有作者配套工具站的推荐链接，仅点击时跳转。填了 GitHub 用户名后，访客浏览器会向第三方接口 `github-contributions-api.jogruber.de` 请求该账号公开贡献数据（会带访客 IP、UA、Referer，不带站点账号与 Cookie），失败时该区块自动隐藏。

## 🛠️ 开发

无构建步骤，模板直改：改 `templates/` 与 `settings.yaml` 后打包即可。

```bash
zip -r geek-blog.zip theme.yaml settings.yaml annotation-setting.yaml templates screenshot.png
```

## ❓ 常见问题

- **改了设置不生效**：确认已保存；刚升级先「重载主题配置」。
- **深色下 Logo 看不清**：系统设置里配深色 Logo，未配时回退主题自带版。
- **页脚状态不显示**：开启状态开关并填可跨域拉取的状态 JSON 地址。

## 🤝 贡献与交流

遇到问题或有建议，欢迎提 [Issue](https://github.com/imkkaCN/geek_blog_theme/issues)；也欢迎 Fork 后提交 Pull Request。交流反馈可加 QQ 群：[点击链接加入群聊【Geek | 极客】](https://qm.qq.com/q/5U9ijvYc6s)。

## 📄 许可证

[MIT](LICENSE)

## ❤️ 致谢

- [Halo](https://www.halo.run) 与[官方主题开发文档](https://docs.halo.run/developer-guide/theme/)
- 封面生成工具的设计参照了张洪 Heo（[blog.zhheo.com](https://blog.zhheo.com)）的封面样式
- 所有使用与反馈的用户

---

**如果这个主题对你有帮助，欢迎 Star ⭐**
