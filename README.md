# @7sings/common-components

面向 Vue 3 和 Element Plus 的 TypeScript 组件库。`Table` 提供前端搜索、排序、分页、行操作和 Excel 导出。数据增删改和弹窗由使用方控制。

## 安装

```sh
npm install @7sings/common-components@0.1.0 vue@^3.5 element-plus@^2.9
```

在应用入口引入样式一次，无需全局注册组件：

```ts
import 'element-plus/dist/index.css'
import '@7sings/common-components/style.css'
```

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Table, type TableColumn, type TableButton } from '@7sings/common-components'

interface Member { id: number; name: string }
const members = ref<Member[]>([{ id: 1, name: '林知夏' }, { id: 2, name: '陈宇航' }])
const columns: TableColumn<Member>[] = [
  { prop: 'id', label: '编号', hasSort: true },
  { prop: 'name', label: '姓名' },
]
const buttons: TableButton<Member>[] = [{
  id: 'delete', label: '删除', type: 'danger',
  operate: (_, row) => { members.value = members.value.filter(item => item.id !== row.id) },
}]
</script>

<template>
  <Table :data-source="members" :columns="columns" :buttons="buttons"
    :search-props="{ prop: 'name', prompt: '搜索姓名' }" excel-name="成员名单" />
</template>
```

## Table API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `dataSource` | `Row[]` | 必填。提供完整数据，组件不会修改原数组。 |
| `columns` | `TableColumn<Row>[]` | 必填。配置 `prop`、`label`，可选 `align`、`width`、`minWidth`、`hasSort`、`isShow`。隐藏列不参与导出。 |
| `buttons` | `TableButton<Row>[]` | 每项包含 `id`、`label`、`operate(index, row)` 和可选的 `type`。`index` 从当前页的 0 开始，修改数据请使用行主键。 |
| `searchProps` | `TableSearch<Row>` | 指定 `prop` 和可选的 `prompt`，支持回车搜索，清空后恢复全部数据。不传则隐藏搜索框。 |
| `initTableData` | `Row[]` | 兼容旧的受控搜索：如果父组件将搜索结果写回 `dataSource`，请同时传入未过滤的完整数组。 |
| `addData` / `showAddButton` | `() => void` / `boolean` | 传入回调后显示添加按钮，可设 `showAddButton` 为 `false` 隐藏。 |
| `excelName` / `showExportButton` | `string` / `boolean` | 默认导出 `信息表.xlsx`，包含过滤和排序后的所有页。可关闭导出按钮。 |
| `loading` / `emptyText` | `boolean` / `string` | 默认 `false` / `暂无数据`。 |
| `rowClassName` | `({ row, rowIndex }) => CSSProperties \| string \| undefined` | 兼容旧版名称，返回行内样式而非 CSS 类名。 |

- `@change-table-data`：搜索时返回匹配的全部行，清空时返回完整数组。只需内置搜索时无须监听。
- `@current-change`：当前高亮行发生变化时返回该行，取消时返回 `null`。
- `#cell="{ row, column, value }"`：自定义数据列单元格；导出使用原始字段值。

## 本地开发

使用 Node.js 22.12+ 或 24，执行 `npm ci`，然后运行：

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动独立 Playground，直接引用 `src`，不依赖后端或预构建。 |
| `npm run typecheck` | 检查库和示例的 TypeScript 类型。 |
| `npm run build` | 在 `dist/` 输出 ESM、CommonJS、CSS 和 `.d.ts`。 |
| `npm run build:playground` / `npm run preview` | 构建到 `playground/dist/` 并预览，不覆盖库产物。 |
| `npm pack` | 自动构建并生成 `7sings-common-components-0.1.0.tgz`。 |

在另一个 Vue 3 + TypeScript 工程中执行 `npm install /绝对路径/7sings-common-components-0.1.0.tgz element-plus`，按上述示例引入组件和样式，执行类型检查及生产构建。验证后可使用 `npm publish ./7sings-common-components-0.1.0.tgz --access public` 发布同一份压缩包；已发布的版本号不可复用。

旧版根目录的 `Table.vue` 已迁移到 `src/Table.vue`。`example/Patients.vue` 仅作为 Vue 2 / Element UI 历史业务参考，不参与编译或发布；可运行的 Vue 3 示例见 `playground/src/Members.vue`。
