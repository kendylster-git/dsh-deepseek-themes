# dsh-deepseek-themes · DeepSeek 经典配色

[English](README.md) | 简体中文

为 [DeepSeek Harness](https://www.deepseek.com/harness/)（DSH）做的四套**全界面配色主题**，每套都以一个 DeepSeek 官方网页的公开配色为灵感。这是非官方社区主题包；一个轻量、可读的浏览器包：零依赖、不联网、不发埋点、没有安装脚本。

![DSH 设置里的 DeepSeek 经典配色面板](assets/screenshots/settings-row.png)

## 四套主题

| 主题 | 参考页面 | 风格 |
| --- | --- | --- |
| **DSH 经典** | [deepseek.com/harness](https://www.deepseek.com/harness/) | 主画布上方是明显的深蓝到石墨渐变，左下角另有一片向上的蓝灰柔光，并在正在对话的输入栏后缓慢渐隐到暗底；石墨色面板与气泡、近白文字、DeepSeek 蓝操作色。 |
| **官网云白** | [deepseek.com](https://www.deepseek.com/) | 主画布保留白到淡蓝的层叠云雾渐变；顶部窗口栏和左侧栏加深为雾蓝（#AAC9EE → #C5DBF4），右侧辅助栏为（#B1CFEE → #C8DDF4）；深海军蓝文字与蓝色操作色。 |
| **网页版蓝白** | [chat.deepseek.com](https://chat.deepseek.com/) · [API 文档](https://api-docs.deepseek.com/zh-cn/) | 纯白主区配 DeepSeek Logo 蓝（#4D6BFE）的品牌字样、按钮与强调色，深海军蓝文字；顶部「应用／编辑」栏严格使用 #4D6BFE，文字与窗口按钮保持原来的深海军蓝（#17264A／#0F1B40）；侧栏 #E8F0FF → #9DB3FF 渐变（选中项 #7894FF）。 |
| **开放平台雾蓝** | [platform.deepseek.com](https://platform.deepseek.com/) | 统一的深雾蓝方案：顶部窗口栏与侧栏是钢蓝到炭黑的雾光渐变，主画布是带柔和雾蓝光的蓝灰底（#1F354B → #0E1620），卡片同样用深蓝灰，配冰蓝文字与天蓝强调色。 |

每套预设都改**整个界面**：聊天正文、消息气泡、输入框、工具卡、代码块、Markdown、菜单和弹层都会跟随，而不只是外框。配色按可读的明暗搭配选取；文字、图标、控件和状态色仍然走 DSH 原生的语义 token。

四套配色里，所有工作区文件夹图标都使用同一个中性色：当前激活的工作区不再单独显示蓝色文件夹图标，展开的树和当前选中的会话仍会表明你所在的位置；按钮、链接和其他 DeepSeek 蓝强调色不变。

在 Windows 上，主内容栏左上角圆角所露出的底色，在四套配色里都与上方「应用／编辑」栏完全一致，不再出现特别亮的圆角描边或异色小三角。

### 真实截图

以下截图取自运行中的插件（DSH 0.3.0-rc.5，Windows 桌面版）。聊天界面用干净的空白新会话，并排除个人侧栏；开放平台雾蓝展示的是公开的 DSH-market 页面，用来呈现统一的深色卡片与清晰的插件名称。

| DSH 经典 | 官网云白 |
| --- | --- |
| ![DSH 经典](assets/screenshots/dsh-classic.png) | ![官网云白](assets/screenshots/website-cloud-white.png) |
| **网页版蓝白** | **开放平台雾蓝** |
| ![网页版蓝白](assets/screenshots/web-blue-white.png) | ![开放平台雾蓝下的 DSH-market](assets/screenshots/platform-fog-blue.png) |

细节图：**官网云白**加深后的非主内容区外框（空白会话，只显示通用导航与工具入口）：

| 顶部窗口栏与左侧栏 | 右侧辅助栏 |
| --- | --- |
| ![官网云白顶部栏与左侧栏](assets/screenshots/cloud-chrome.png) | ![官网云白右侧辅助栏](assets/screenshots/cloud-rightbar.png) |

细节图：**网页版蓝白**的顶部窗口栏现已严格使用 DeepSeek Logo 蓝 `#4D6BFE`，「应用／编辑」文字与窗口按钮恢复为原来的深海军蓝；下方是蓝色渐变侧栏（只保留通用导航，没有工作区和会话内容）：
![网页版蓝白顶部栏与侧栏细节](assets/screenshots/web-sidebar.png)

## 安装

在 DSH-market 的「主题与外观」里找到 **DeepSeek 经典配色** 安装；或者在 DSH 打开 **插件 → 添加插件**，填包名：

```text
dsh-deepseek-themes
```

命令行等价写法：

```sh
dsh plugin --profile desktop add dsh-deepseek-themes
```

没有依赖，也没有安装／构建脚本。新发布的 npm 版本在镜像上可能有同步延迟；安装后若客户端提示需要重启，按提示重启即可。

## 使用

1. 打开 **设置**（Windows/Linux 按 `Ctrl+,`，macOS 按 `Cmd+,`）。
2. 进入 **通用设置**，找到 **DeepSeek 经典配色**。
3. 点 **DSH 经典**、**官网云白**、**网页版蓝白** 或 **开放平台雾蓝**，界面立即切换。
4. 点 **恢复原生外观（跟随系统）** 回到 DSH 自带外观。直接点 DSH 原生的「浅色／深色／跟随系统」也会回到原生外观。

选择记在本机浏览器的 `localStorage` 里，只有一个键 `dsh.deepseek-themes.v1`。首次使用默认选中 **DSH 经典**（深色外观）。

## 兼容范围

- 声明支持的 DSH 范围：`>=0.3.0-rc.5 <0.5.0-0`。
- 实际验证：**DSH 0.3.0-rc.5** 与 **DSH 0.4.0-rc.1，Windows 桌面版**。在 0.4.0-rc.1 上四套主题均能加载，恢复原生可用，左右外框渐变与网页版蓝白严格的 `#4D6BFE` 顶栏及其原始深海军蓝前景保持不变，页面重载后网页版蓝白仍能保留。DSH 0.4 的主题包只新增了 macOS 毛玻璃专用的侧栏 token，Windows 使用的 token 均仍存在。
- 主题通过 DSH 的公开主题注册服务和 `settings.general.item` 插槽接入。带氛围渐变的主题会给原生标题栏／主栏／侧栏容器加本插件私有的 `data-dsh-dst-*` 标记来做渐变。开放平台雾蓝现在整份文档都使用同一套深雾蓝 token（包括主画布卡片与 portal 菜单），不再把主区单独设成浅色；若未来 DSH 改了这部分原生结构，颜色 token 仍然生效，受影响的只是装饰性渐变。**声明范围以外的版本不保证可用。**

## 隐私与安全

- **不联网**：没有 `fetch`、XHR、WebSocket、HTTP 路由或远程资源。
- **不收集**：没有统计、埋点、标识符，也不记录用户内容。
- **不读写文件或凭据**：不调用宿主机文件系统、Shell、凭据或会话接口。
- **零可执行依赖**：纯 JavaScript 浏览器包，没有 npm 依赖、安装钩子或构建步骤。
- 唯一保存的状态是一个浏览器 `localStorage` 条目。禁用或卸载插件会注销主题、移除样式，页面回到 DSH 原生外观。

完整浏览器代码在 [`client.js`](client.js)，由 [`scripts/build.mjs`](scripts/build.mjs) 从 [`src/`](src/) 的可读源码组装。

## 开发

```sh
node scripts/build.mjs      # 从 src/ 生成 client.js
node scripts/verify.mjs     # 校验配色、对比度、元数据、文件与包卫生
python scripts/make_icon.py # 可选：重画 assets/icon.png（需要 Pillow）
```

构建与校验不需要安装依赖。`src/base-tokens.json` 的基础 token 由 `@deepseek-ai/dsh-client-ui-theme` 0.3.0-rc.5 随包 CSS 解析得到；每套预设在此之上覆盖自己的颜色角色。校验检查全部 149 个 token、主要文字对比度、资源、语言元数据和包卫生。

设计说明：[docs/DESIGN.md](docs/DESIGN.md) · 发布清单：[docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md)

## 卸载

在 DSH 的插件页移除 **DeepSeek 经典配色**（或执行 `dsh plugin --profile desktop remove dsh-deepseek-themes`）。当前自定义主题随之注销，DSH 回到原生外观。

## 声明与许可

这是**非官方**的独立社区项目，**与 DeepSeek 官方无关联，未获官方赞助或背书**。“DeepSeek”“DeepSeek Harness”等名称归其权利人所有。配色灵感来自 DeepSeek 官方网页公开可见的颜色；不包含其 Logo、插画、文案或源文件。扇形色卡图标为本项目原创。

[MIT 许可证](LICENSE)。
