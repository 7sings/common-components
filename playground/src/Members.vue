<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElDialog, ElForm, ElFormItem, ElInput, ElMessageBox, ElOption, ElSelect } from 'element-plus'
import { Table, type TableColumn, type TableButton } from '../../src'

defineProps<{ loading?: boolean; empty?: boolean }>()
const teams = ['产品设计', '技术研发', '市场运营', '客户成功']
const roles = ['管理员', '成员', '访客']
const statuses = ['活跃', '待激活', '已停用']
const names = ['林知夏', '陈宇航', '周雨桐', '张明远', '苏念', '许一帆', '沈清', '方旭', '徐安', '陆诗涵', '吴星辰', '赵蓝', '林远']
const members = ref(names.map((name, index) => ({
  id: index + 1,
  name,
  team: teams[index % teams.length],
  role: roles[[0, 1, 1, 2, 1][index % 5]],
  status: statuses[[0, 0, 1, 0, 2][index % 5]],
  joined: `2026-${String(11 - index % 10).padStart(2, '0')}-${18 - index % 8}`,
})))
type Member = typeof members.value[number]
const columns: TableColumn<Member>[] = [
  { prop: 'name', label: '成员姓名', minWidth: 160 },
  { prop: 'team', label: '所属团队', minWidth: 120 },
  { prop: 'role', label: '角色', minWidth: 90 },
  { prop: 'status', label: '状态', minWidth: 110 },
  { prop: 'joined', label: '加入日期', hasSort: true, minWidth: 142 },
]
const buttons: TableButton<Member>[] = [
  { id: 1, label: '详情', type: 'primary', operate: (_, row) => {
    ElMessageBox.alert(`${row.team} · ${row.role} · ${row.status} · ${row.joined} 加入`, row.name)
  } },
  { id: 2, label: '编辑', type: 'primary', operate: (_, row) => edit(row) },
  { id: 3, label: '删除', type: 'danger', operate: (_, row) => {
    ElMessageBox.confirm(`确定删除成员「${row.name}」吗？`, '删除成员', { type: 'warning' })
      .then(() => { members.value = members.value.filter(member => member.id !== row.id) })
      .catch(() => {})
  } },
]

let nextId = members.value.length + 1
const dialog = ref(false)
const draft = ref<Member>()
function edit(row?: Member) {
  draft.value = row ? { ...row } : {
    id: 0, name: '', team: teams[0], role: roles[1], status: statuses[0],
    joined: new Date().toLocaleDateString('sv-SE'),
  }
  dialog.value = true
}

function save() {
  const member = draft.value
  if (!member?.name.trim()) return
  member.name = member.name.trim()
  if (member.id) members.value = members.value.map(row => row.id === member.id ? member : row)
  else members.value.unshift({ ...member, id: nextId++ })
  dialog.value = false
}
</script>

<template>
  <Table :columns="columns" :data-source="empty ? [] : members" :loading="loading" :buttons="buttons"
    :search-props="{ prop: 'name', prompt: '搜索成员姓名' }" :add-data="edit" :show-add-button="!empty"
    excel-name="团队成员">
    <template #cell="{ column, row, value }">
      <span v-if="column.prop === 'name'" class="member">
        <span class="avatar" :class="`tone-${row.id % 5}`">{{ row.name[0] }}</span>{{ row.name }}
      </span>
      <span v-else-if="column.prop === 'status'" class="status" :class="`state-${statuses.indexOf(row.status)}`">{{ value }}</span>
      <span v-else>{{ value }}</span>
    </template>
  </Table>
  <ElDialog v-model="dialog" :title="draft?.id ? '编辑成员' : '添加成员'" width="min(420px, 92vw)">
    <ElForm v-if="draft" label-width="70px" @submit.prevent="save">
      <ElFormItem label="姓名" required><ElInput v-model="draft.name" maxlength="30" /></ElFormItem>
      <ElFormItem label="团队">
        <ElSelect v-model="draft.team"><ElOption v-for="team in teams" :key="team" :value="team" /></ElSelect>
      </ElFormItem>
      <ElFormItem label="角色">
        <ElSelect v-model="draft.role"><ElOption v-for="role in roles" :key="role" :value="role" /></ElSelect>
      </ElFormItem>
      <ElFormItem label="状态">
        <ElSelect v-model="draft.status"><ElOption v-for="status in statuses" :key="status" :value="status" /></ElSelect>
      </ElFormItem>
    </ElForm>
    <template #footer>
      <ElButton @click="dialog = false">取消</ElButton>
      <ElButton type="primary" :disabled="!draft?.name.trim()" @click="save">保存</ElButton>
    </template>
  </ElDialog>
</template>

<style scoped>
.member, .status, .avatar { display: inline-flex; align-items: center; }
.member { gap: 12px; font-weight: 550; color: #1d2638; }
.avatar { justify-content: center; width: 34px; height: 34px; border-radius: 50%; }
.tone-1 { background: #eae7ff; color: #6651cb; }
.tone-2 { background: #daefff; color: #2274b5; }
.tone-3 { background: #ffe7d8; color: #b45123; }
.tone-4 { background: #cef4ee; color: #107969; }
.tone-0 { background: #fbe1ef; color: #b24078; }
.status { gap: 6px; border-radius: 12px; padding: 1px 10px; font-size: 12px; }
.status::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.state-0 { color: #088259; background: #e5f8ef; }
.state-1 { color: #a75d00; background: #fff3d8; }
.state-2 { color: #687386; background: #eef1f5; }
</style>
