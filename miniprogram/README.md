# 拼豆工坊 · 微信小程序

由 Web 版（Vite + React）迁移的**原生小程序**骨架：发现、创作（12×12 格子）、我的、作品详情。数据与 `src/constants.ts` 对齐，使用 `utils/mock.js`。

## 如何运行

1. 安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)。
2. 选择 **导入项目**，**项目目录**任选其一：
   - **推荐**：选仓库根目录 **`pinDouStudio`**（与 Web 的 `package.json` 同级）。根目录已有 `project.config.json`，且配置了 `"miniprogramRoot": "miniprogram/"`，工具会从子目录读取 `app.json`。
   - 或：直接选 **`pinDouStudio/miniprogram`** 作为目录（此时以 `miniprogram` 为项目根）。
3. AppID 可使用测试号或 `touristappid`（仅本地预览）。
4. 点击 **编译**。

若报错「根目录未找到 app.json」，说明选成了不含 `app.json` 的目录：请按上面改为 **`pinDouStudio`** 或 **`pinDouStudio/miniprogram`**。

## 图片域名

列表与详情使用 `lh3.googleusercontent.com` 图片。请在微信公众平台 → 开发 → 开发管理 → **服务器域名** → **downloadFile 合法域名** 中添加：

`https://lh3.googleusercontent.com`

（仅真机/体验版必配；开发者工具中可在「详情 → 本地设置」勾选「不校验合法域名」做本地调试。）

## 与 Web 版的差异

- 无 `lucide-react` / `motion` / Tailwind，样式为 **WXSS**。
- 未接 **Gemini**：小程序端不宜直连密钥；若要做 AI 生成，请用**云函数或自建后端**转发。
- 底部 **发现 / 创作 / 我的** 使用自定义栏 + `wx.reLaunch`，避免 tabBar 必须上传本地图标文件。

## 目录说明

| 路径 | 说明 |
|------|------|
| `app.js` / `app.json` / `app.wxss` | 小程序入口与全局样式 |
| `pages/discover/` | 发现页 |
| `pages/editor/` | 拼豆编辑器 |
| `pages/profile/` | 个人页 |
| `pages/detail/` | 详情（参数 `id`） |
| `utils/mock.js` | Mock 数据 |

## 正式上架前建议

- 替换 `project.config.json` 中的 `appid`。
- 接入真实登录与接口。
- 为 tab 或导航补充设计稿级图标与动效。
