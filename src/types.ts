import type { CSSProperties } from 'vue'
import type { ButtonProps } from 'element-plus'

type Field<Row> = Extract<keyof Row, string>

export interface TableColumn<Row = Record<string, unknown>> {
  prop: Field<Row>
  label: string
  width?: number | string
  minWidth?: number | string
  align?: 'left' | 'center' | 'right'
  hasSort?: boolean
  isShow?: boolean
  type?: string
}

export interface TableSearch<Row = Record<string, unknown>> {
  prop: Field<Row>
  prompt?: string
}

export interface TableButton<Row = Record<string, unknown>> {
  id: number | string
  label: string
  type?: ButtonProps['type']
  operate: (index: number, row: Row) => void
}

export interface TableProps<Row extends object> {
  dataSource: Row[]
  columns: TableColumn<Row>[]
  buttons?: TableButton<Row>[]
  rowClassName?: (context: { row: Row; rowIndex: number }) => CSSProperties | string | undefined
  searchProps?: TableSearch<Row>
  initTableData?: Row[]
  loading?: boolean
  addData?: () => void
  emptyText?: string
  excelName?: string
  showAddButton?: boolean
  showExportButton?: boolean
}
