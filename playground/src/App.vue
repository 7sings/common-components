<script setup lang="ts">
import { ref } from 'vue'
import { ElConfigProvider, ElMessage, ElSwitch } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { CopyDocument, RefreshRight, View } from '@element-plus/icons-vue'
import { name, version } from '../../package.json'
import Members from './Members.vue'
import source from './Members.vue?raw'

const install = `npm i ${name}`
const code = source.replace("'../../src'", `'${name}'\nimport 'element-plus/dist/index.css'\nimport '${name}/style.css'`)
const showCode = ref(false)
const loading = ref(false)
const empty = ref(false)
const revision = ref(0)

function reset() {
  loading.value = empty.value = false
  revision.value++
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('已复制')
  } catch {
    ElMessage.warning('无法访问剪贴板，请手动复制')
  }
}
</script>

<template>
  <ElConfigProvider :locale="zhCn">
    <header>
      <nav>
        <svg class="mark" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
          <path d="M18 1 35 10 18 19 1 10Z"/>
          <path d="m1 18 5-2.7 12 6.4 12-6.4 5 2.7-17 9Z" opacity=".75"/>
          <path d="m1 26 5-2.7 12 6.4 12-6.4 5 2.7-17 9Z" opacity=".5"/>
        </svg>
        <strong>Common Components</strong>
        <span class="section">Playground</span>
        <span class="version">v{{ version }}</span>
        <a href="https://github.com/7sings/common-components" target="_blank" rel="noopener" aria-label="GitHub 仓库">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/>
          </svg>
        </a>
      </nav>
    </header>
    <main>
      <div class="intro">
        <div>
          <h1>Table <span>表格</span></h1>
          <p>在成员列表中体验搜索、排序、分页和 Excel 导出。</p>
        </div>
        <button class="install" title="复制安装命令" @click="copy(install)">
          <span>$</span> {{ install }} <CopyDocument />
        </button>
      </div>
      <section class="demo">
        <div class="bar">
          <div class="tabs">
            <button :aria-pressed="!showCode" @click="showCode = false"><View />预览</button>
            <button :aria-pressed="showCode" @click="showCode = true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/></svg>
              源码
            </button>
          </div>
          <div v-if="!showCode" class="controls">
            <label>加载中 <ElSwitch v-model="loading" size="small" aria-label="加载中" /></label>
            <label>空数据 <ElSwitch v-model="empty" size="small" aria-label="空数据" /></label>
            <button title="重置示例" @click="reset"><RefreshRight />重置</button>
          </div>
          <button v-else @click="copy(code)"><CopyDocument />复制源码</button>
        </div>
        <div v-show="!showCode" class="preview">
          <Members :key="revision" :loading="loading" :empty="empty" />
        </div>
        <pre v-if="showCode"><code>{{ code }}</code></pre>
      </section>
    </main>
  </ElConfigProvider>
</template>
