<script setup lang="ts" generic="Row extends object">
import { computed, normalizeStyle, ref, shallowRef, watch } from 'vue'
import { Download, Plus, Search } from '@element-plus/icons-vue'
import { ElButton, ElInput, ElMessage, ElPagination, ElTable, ElTableColumn, vLoading } from 'element-plus'
import type { TableProps } from './types.js'

const props = withDefaults(defineProps<TableProps<Row>>(), {
  emptyText: '暂无数据',
  showAddButton: true,
  showExportButton: true,
})
const emit = defineEmits<{
  changeTableData: [rows: Row[]]
  currentChange: [row: Row | null]
}>()
defineSlots<{
  cell?(scope: { row: Row; column: TableProps<Row>['columns'][number]; value: Row[keyof Row] }): unknown
}>()

const visibleColumns = computed(() => props.columns.filter(column => column.isShow !== false))
const input = ref('')
const keyword = ref('')
const page = ref(1)
const pageSize = ref(5)
const exporting = ref(false)
const sort = shallowRef<{ prop: keyof Row; order: 'ascending' | 'descending' | null }>()

function rowStyle(context: { row: Row; rowIndex: number }) {
  const style = props.rowClassName?.(context)
  if (typeof style !== 'string') return style ?? {}
  const normalized = normalizeStyle([style])
  return typeof normalized === 'object' ? normalized : {}
}

function changeSort({ prop, order }: { prop: string | null; order: 'ascending' | 'descending' | null }) {
  const column = visibleColumns.value.find(column => column.prop === prop)
  sort.value = column && order ? { prop: column.prop, order } : undefined
  page.value = 1
}

function filterRows(rows: Row[]) {
  const field = props.searchProps?.prop
  if (!field || !keyword.value) return rows
  return rows.filter(row => String(row[field] ?? '').toLowerCase().includes(keyword.value))
}

function search() {
  keyword.value = input.value.trim().toLowerCase()
  page.value = 1
  emit('changeTableData', filterRows(props.initTableData ?? props.dataSource))
}

const rows = computed(() => {
  const filtered = filterRows(keyword.value && props.initTableData ? props.initTableData : props.dataSource)
  const sorting = sort.value
  if (!sorting?.order) return filtered
  const direction = sorting.order === 'ascending' ? 1 : -1
  const collator = new Intl.Collator('zh-CN', { numeric: true })
  return [...filtered].sort((left, right) => {
    const first = left[sorting.prop]
    const second = right[sorting.prop]
    const difference = typeof first === 'number' && typeof second === 'number'
      ? first - second
      : collator.compare(String(first ?? ''), String(second ?? ''))
    return direction * difference
  })
})

watch(() => rows.value.length, total => {
  page.value = Math.min(page.value, Math.max(1, Math.ceil(total / pageSize.value)))
})

const pageRows = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return rows.value.slice(start, start + pageSize.value)
})

async function exportExcel() {
  exporting.value = true
  try {
    const { default: writeExcelFile } = await import('write-excel-file/browser')
    const header = visibleColumns.value.map(column => column.label)
    const data = rows.value.map(row => visibleColumns.value.map(({ prop }) => {
      const value = row[prop]
      return typeof value === 'number' || typeof value === 'boolean' ? value : String(value ?? '')
    }))
    const name = (props.excelName || '信息表').replace(/\.xlsx?$/i, '')
    await writeExcelFile([header, ...data]).toFile(`${name}.xlsx`)
  } catch {
    ElMessage.error('导出失败，请重试')
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <div class="cc-table">
    <div v-if="searchProps || showExportButton || (addData && showAddButton)" class="cc-toolbar">
      <form v-if="searchProps" class="cc-search" @submit.prevent="search">
        <ElInput v-model="input" :prefix-icon="Search" :placeholder="searchProps.prompt || '请输入关键词'"
          clearable @clear="search" />
        <ElButton native-type="submit">搜索</ElButton>
      </form>
      <div class="cc-actions">
        <ElButton v-if="showExportButton" :icon="Download" :loading="exporting"
          :disabled="loading || !rows.length || !visibleColumns.length" @click="exportExcel">导出数据</ElButton>
        <ElButton v-if="addData && showAddButton" :icon="Plus" type="primary" @click="addData()">添加</ElButton>
      </div>
    </div>
    <ElTable v-loading="loading" :data="pageRows" :empty-text="emptyText"
      :row-style="rowStyle" highlight-current-row element-loading-text="正在加载"
      @current-change="emit('currentChange', $event ?? null)" @sort-change="changeSort">
      <ElTableColumn v-for="column in visibleColumns" :key="column.prop" :prop="column.prop"
        :label="column.label" :width="column.width" :min-width="column.minWidth"
        :align="column.align" :sortable="column.hasSort ? 'custom' : false">
        <template #default="{ row }">
          <slot name="cell" :row="row" :column="column" :value="row[column.prop]">{{ row[column.prop] }}</slot>
        </template>
      </ElTableColumn>
      <ElTableColumn v-if="buttons?.length" label="操作" :min-width="buttons.length * 60 + 24" align="center">
        <template #default="{ row, $index }">
          <ElButton v-for="button in buttons" :key="button.id" link :type="button.type"
            @click.stop="button.operate($index, row)">{{ button.label }}</ElButton>
        </template>
      </ElTableColumn>
    </ElTable>
    <ElPagination v-model:current-page="page" v-model:page-size="pageSize" background
      :total="rows.length" :pager-count="5" :page-sizes="[5, 10, 20, 50]" layout="total, sizes, prev, pager, next, jumper"
      @size-change="page = 1" />
  </div>
</template>

<style scoped>
.cc-table { min-width: 0; }
.cc-toolbar, .cc-search, .cc-actions { display: flex; align-items: center; gap: 10px; }
.cc-toolbar { flex-wrap: wrap; margin-bottom: 18px; }
.cc-search { width: min(100%, 320px); }
.cc-actions { margin-left: auto; }
.cc-actions .el-button { margin: 0; }
.el-pagination { margin-top: 18px; flex-wrap: wrap; justify-content: flex-end; gap: 8px 0; }
@media (max-width: 600px) {
  .cc-search { width: 100%; }
  .el-pagination { justify-content: center; row-gap: 5px; }
  .el-pagination :deep(.el-pagination__total), .el-pagination :deep(.el-pagination__sizes) { order: -2; }
  .el-pagination::before { content: ''; flex-basis: 100%; order: -1; }
  .el-pagination :deep(.el-pagination__jump) { display: none; }
}
</style>
