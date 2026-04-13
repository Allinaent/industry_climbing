* 第一轮
使用 Next.js 为一家专注于工业攀爬服务（例如窗户清洁及其他相关任务）的团队创建一个首页。该首页应重点展示团队的专业技能、服务项目、安全规程和联系方式。设计应简洁专业，以体现服务性质。
 ### 主要功能：
 - **首页横幅**：一张醒目的横幅图片，配以与工业攀爬相关的标语。
 - **关于我们**：简要介绍团队及其在工业攀爬领域的经验。
 - **服务项目**：列出窗户清洁、建筑维护等服务项目，并为每项服务添加图标或图片。
 - **安全规程**：重点介绍安全措施和相关认证，以增强潜在客户的信心。
 - **联系方式**：方便查找的联系表单或咨询链接。
 - **客户评价**：如有客户评价或推荐，请在此处展示。
 ### 实施步骤：
 1. **搭建 Next.js 环境**：确保已安装 Node.js，然后创建一个新的 Next.js 项目。
 2. **设计布局**：使用 Tailwind CSS 或 styled-components 等 CSS 框架实现响应式设计。
 3. **实现组件**：为页面的页眉、页脚和各个部分创建可重用的组件。
 4. **添加图片和内容**：使用与工业攀爬相关的高质量图片，并为每个部分撰写引人入胜的内容。
 5. **测试响应式设计**：在不同设备上检查页面，确保其在所有设备上都能正常显示。
 6. **部署页面**：使用 Vercel 或 Netlify 等平台进行部署。
 # 输出格式
 - 最终代码应结构清晰，包含各个独立组件，以便于维护，并遵循 React 和 Next.js 开发的最佳实践。

 * 第二轮
打开页面有如下的报错，请修复并测试：
```
Build Error
Failed to compile

Next.js (14.2.0) is outdated (learn more)
app/layout.tsx
An error occurred in `next/font`.

Error: Cannot find module 'autoprefixer'
Require stack:
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/blocks/css/index.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/index.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack-config.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/server/dev/hot-reloader-webpack.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/server/lib/router-utils/setup-dev-bundler.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/server/lib/router-server.js
- /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/server/lib/start-server.js
    at Module._resolveFilename (node:internal/modules/cjs/loader:1475:15)
    at /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/server/require-hook.js:55:36
    at wrapResolveFilename (node:internal/modules/cjs/loader:1048:27)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1093:12)
    at require.resolve (node:internal/modules/helpers:209:31)
    at loadPlugin (/Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js:49:32)
    at /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js:157:56
    at Array.map (<anonymous>)
    at getPostCssPlugins (/Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js:157:47)
    at async /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/config/blocks/css/index.js:124:36
    at async /Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:86:33
    at async Span.traceAsyncFn (/Users/edy/work/docker-projects/2-climbing/industrial_climbing-seed/node_modules/next/dist/trace/trace.js:154:20)
This error occurred during the build process and can only be dismissed by fixing the error.
```
