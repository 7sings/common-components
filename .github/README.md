# Common Components

基于 Vue 3、TypeScript 和 Element Plus 的组件库。目前提供 `Table`，使用 Vite 构建，附带独立的 Playground。

如果你想在应用中使用组件，请先看 [安装、示例与 Table API](../README.md) 或 [npm 包页面](https://www.npmjs.com/package/@7sings/common-components)。

## 启动本地开发

推荐使用 Node.js 24 和 npm。在终端执行：

```sh
git clone https://github.com/7sings/common-components.git
cd common-components
npm ci
npm run dev
```

打开终端打印的地址（通常是 `http://localhost:5173/`）。看到成员列表后，试着修改 [Members.vue](../playground/src/Members.vue) 中的列标题并保存，页面会自动更新。

Playground 从 `../../src` 引入本地组件，无需安装已发布的包、启动后端或预先构建。页面「源码」标签为了方便使用者复制，会将导入路径显示为 npm 包名。

## 从哪里开始改

| 任务 | 文件 |
| --- | --- |
| 修改表格交互、样式或导出逻辑 | [src/Table.vue](../src/Table.vue) |
| 调整组件属性、列配置和回调类型 | [src/types.ts](../src/types.ts) |
| 导出新组件和公共类型 | [src/index.ts](../src/index.ts) |
| 修改示例数据或演示操作 | [playground/src/Members.vue](../playground/src/Members.vue) |
| 调整预览页面和状态开关 | [playground/src/App.vue](../playground/src/App.vue) |

新增组件时，在 `src/` 中实现组件，从 `src/index.ts` 导出，在 `playground/src/` 添加可运行的示例并接入预览页面。如果对外用法发生变化，请同步更新[使用文档](../README.md)。

旧版 [example/Patients.vue](../example/Patients.vue) 仅作 Vue 2 / Element UI 迁移参考，不参与构建或发布。

## 提交 Pull Request 前

1. 在 Playground 中验证改动。修改表格时，试一下搜索、跨页排序、空数据和加载状态；涉及导出时，检查文件中的列和行数。
2. 运行 `npm run build`，检查组件和示例类型，并在 `dist/` 生成 ESM、CommonJS、CSS 和类型声明。只检查类型可运行 `npm run typecheck`。
3. 若改动了 Playground，运行 `npm run build:playground`，再用 `npm run preview` 预览 `playground/dist/`。
4. 从开发分支向 `main` 提交 PR，说明改动和验证方式。普通贡献无需修改版本号，也不要提交构建产物。

## 验证安装包

在仓库根目录运行 `npm pack`。`prepack` 会自动执行构建，最后输出生成的 `.tgz` 文件名。在独立 Vue 项目中，用 `npm install --no-save <压缩包的绝对路径>` 安装，按照[使用文档](../README.md)引入组件和样式，检查类型、交互和生产构建。

## 发布（维护者）

准备发版时，运行 `npm version patch --no-git-tag-version`（按需改用 `minor` 或 `major`），将 `package.json` 和 `package-lock.json` 一起提交。

推送或合并到 `main` 后，[发布工作流](workflows/publish.yml) 会对比 npm 上已有的正式版本。只有更高的正式版本才会触发打包与发布；相同版本、回退版本和预发布版本都会跳过。可在 [GitHub Actions](https://github.com/7sings/common-components/actions/workflows/publish.yml) 查看结果。

仓库首页显示本文件 `.github/README.md`，npm 包使用根目录的 `README.md`。修改使用文档后，npm 页面会在新版本发布时更新。

## 许可证

[MIT](../LICENSE) © 2026 7sings
