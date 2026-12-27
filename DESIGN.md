# GeekBlog Theme DESIGN

Token 唯一来源（`templates/assets/style.css` 的 CSS 变量）。

- 黑白灰：bg `#f5f5f5`/`#0a0a0a`，surface `#ffffff`/`#171717`，border `#e5e5e5`/`#262626`，
  text `#171717`/`#ededed`，muted `#737373`/`#a3a3a3`，accent `#6C4CF1` 仅小点缀（链接、置顶标记）。
- 圆角：控件 `rounded-md`（6px）菜单式，不用胶囊；卡片 12px。
- 卡片紧凑等高：封面 16/8.2、标题 17px、摘要三行截断、页脚标签与统计贴底。
- 字体：系统字体栈（PingFang SC / Microsoft YaHei 优先中文）。
- 深浅双模式：`data-theme` + `data-color-scheme` + `color-scheme-*` class 同步，
  首屏内联脚本读 localStorage（`geek-blog-color-scheme`）或主题设置默认值，避免闪烁。
- 顶栏全宽细边框、sticky；内容最大宽 1180px，文章 800px。
- 移动端：≤900px 主菜单收进左侧抽屉；≤640px 单列卡片、无横向滚动。
- 认证页：同一套 token 覆盖 Halo 注入表单（`.halo-form` 等），社交登录按钮描边式。

## 1.1.0 大改（2026-12-27）
- 组件化等效三层：token → 基础原语（btn/chip/tag/icon-btn）→ 弹簧过渡（--spring/--ease）
  → 特色卡片（hero/侧边栏/目录/作者卡）；Halo Thymeleaf 无 React，不硬套构建。
- 菜单读后台 menuFinder，图标优先 annotation SVG（灰度统一），未配置按名称匹配；
  下拉 opacity+位移+缩放丝滑展开，抽屉子菜单默认收起、点开手风琴动画。
- 文章目录侧栏 sticky + 滚动高亮，移动端折叠在文首；阅读进度、字数、代码复制、标题锚点。
- 主题设置六组：样式/顶栏/首页/文章/页脚/功能，全部真实生效，模板对未保存配置有默认值兜底。
