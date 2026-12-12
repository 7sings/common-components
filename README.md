# @7sings/common-components

在 Vue 3 应用中使用 `Table`，传入行数据和列配置即可显示表格。组件在浏览器中完成搜索、排序、分页和 Excel 导出。添加、编辑、删除等操作由你的应用处理。

## 安装

适用于 Vue 3.5+（3.x）和 Element Plus 2.9+（2.x）。在已有的 Vue 3.5 项目中执行：

```sh
npm install @7sings/common-components element-plus@^2.9
```

在应用入口（如 `src/main.ts`）引入样式，无需全局注册组件。如果项目已引入 Element Plus 样式，只需添加第二行。

```ts
import 'element-plus/dist/index.css'
import '@7sings/common-components/style.css'
```

## 第一个表格

将下例放入 Vue 单文件组件。点击「编号」可排序，输入姓名后按回车可搜索。「删除」只修改示例中的本地数组。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Table, type TableColumn, type TableButton } from '@7sings/common-components'

interface Member {
  id: number
  name: string
}

const members = ref<Member[]>([
  { id: 1, name: '林知夏' },
  { id: 2, name: '陈宇航' },
])
const columns: TableColumn<Member>[] = [
  { prop: 'id', label: '编号', hasSort: true },
  { prop: 'name', label: '姓名' },
]
const buttons: TableButton<Member>[] = [
  {
    id: 'delete',
    label: '删除',
    type: 'danger',
    operate: (_, row) => {
      members.value = members.value.filter(item => item.id !== row.id)
    },
  },
]
</script>

<template>
  <Table
    :data-source="members"
    :columns="columns"
    :buttons="buttons"
    :search-props="{ prop: 'name', prompt: '搜索姓名' }"
    excel-name="成员名单"
  />
</template>
```

默认每页显示 5 行。搜索后点击「导出数据」，会把所有页的匹配结果按当前顺序导出到 `成员名单.xlsx`。如果接口只返回一页，搜索、排序和导出也只能处理这一页。

## Table API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `dataSource` | `Row[]` | 必填。提供完整数据，组件不会修改原数组。 |
| `columns` | `TableColumn<Row>[]` | 必填。`prop` 是行数据的字段名，`label` 是表头。可设置 `align`、`width`、`minWidth`。用 `hasSort: true` 启用排序，`isShow: false` 隐藏列并从导出中排除。 |
| `buttons` | `TableButton<Row>[]` | 每项包含 `id`、`label`、`operate(index, row)` 和可选的 `type`。`index` 从当前页的 0 开始，修改数据请使用行主键。 |
| `searchProps` | `TableSearch<Row>` | 指定 `prop` 和可选的 `prompt`，支持回车搜索，清空后恢复全部数据。不传则隐藏搜索框。 |
| `initTableData` | `Row[]` | 兼容旧的受控搜索：如果父组件将搜索结果写回 `dataSource`，请同时传入未过滤的完整数组。 |
| `addData` / `showAddButton` | `() => void` / `boolean` | 传入回调后显示添加按钮，可设 `showAddButton` 为 `false` 隐藏。 |
| `excelName` / `showExportButton` | `string` / `boolean` | 默认导出 `信息表.xlsx`。设 `showExportButton` 为 `false` 可隐藏导出按钮。 |
| `loading` / `emptyText` | `boolean` / `string` | 默认 `false` / `暂无数据`。 |
| `rowClassName` | `({ row, rowIndex }) => CSSProperties \| string \| undefined` | 兼容旧版名称，返回行内样式而非 CSS 类名。 |

### 事件

- `@change-table-data`：搜索时返回匹配的全部行，清空时返回完整数组。只需内置搜索时无须监听。
- `@current-change`：当前高亮行发生变化时返回该行，取消时返回 `null`。

### 自定义单元格

将下面的插槽放在 `<Table>` 和 `</Table>` 之间，可以只加粗姓名，保留其他列的原始内容。插槽只影响显示，不改变导出值。

```vue
<template #cell="{ column, value }">
  <strong v-if="column.prop === 'name'">{{ value }}</strong>
  <span v-else>{{ value }}</span>
</template>
```

更多用法见[成员管理示例](https://github.com/7sings/common-components/blob/main/playground/src/Members.vue)，包含添加、编辑、删除确认和状态标签。

## 许可证

[MIT](https://github.com/7sings/common-components/blob/main/LICENSE) © 2026 7sings
