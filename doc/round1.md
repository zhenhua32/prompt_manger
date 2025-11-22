我已经为你生成了一个完整的 Chrome 插件项目，用于管理 AI 提示词。该项目使用了 React, Vite, Tailwind CSS 以及 Lucide Icons，并实现了你要求的所有功能。

项目概览
目录结构:
src: 源代码目录
components/: UI 组件 (PromptList, PromptItem, PromptForm)
hooks/: 自定义 Hooks (usePrompts)
utils/: 工具函数 (storage)
public: 静态资源 (manifest.json)
dist: 构建产物 (用于加载到 Chrome)

已实现功能
Prompt 管理:
创建/编辑: 点击 "+" 按钮添加，点击编辑图标修改。
删除: 单个删除或通过复选框批量删除。
分类: 支持添加标签 (Tags) 和选择模型 (Model)。
快速调用:
点击复制图标即可将提示词复制到剪贴板。
多模型支持:
在创建/编辑时可以选择 GPT-4, GPT-3.5, DALL·E, Midjourney 等模型。
搜索功能:
顶部搜索栏支持按标题、内容或标签搜索。
导入导出:
导出: 点击下载图标将所有提示词导出为 JSON 文件。
导入: 点击上传图标导入 JSON 备份。
用户界面:
使用 Tailwind CSS 构建的现代化 UI。
拖拽排序: 在非搜索模式下，支持拖拽卡片进行排序。
如何安装和使用
构建项目 (我已经为你运行了构建命令，dist 目录已准备好):
如果你需要重新构建，请运行:

npm run build

加载到 Chrome:

打开 Chrome 浏览器，在地址栏输入 chrome://extensions/ 并回车。
在右上角开启 "开发者模式" (Developer mode)。
点击左上角的 "加载已解压的扩展程序" (Load unpacked)。
选择本项目下的 dist 文件夹 (dist)。
开始使用:

点击浏览器工具栏中的插件图标即可打开管理界面。
首次使用时列表为空，你可以点击右上角的 "+" 按钮添加
你的第一个 Prompt。

现在你可以直接在 Chrome 中加载并测试这个插件了。如果有任何修改需求，可以直接编辑 src 目录下的代码并重新运行 npm run build。
