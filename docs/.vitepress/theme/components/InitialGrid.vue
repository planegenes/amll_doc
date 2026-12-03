<script setup lang="ts">
import { computed } from 'vue'

import InitialCard from './InitialCard.vue'

interface GridItem {
  /** 主文本：声母 b / 韵母 aa / 假名 あ */
  main: string
  /** 副文本：IPA 音标，如 [p] / 罗马字，如 a */
  sub?: string
  /** 例字（可选，仅需主副文本时可省略） */
  example?: string
  /** 例字读音（粤拼） */
  reading?: string
  /** 置空标记：为 true 时该格渲染为空单元格（用于五十音图等挖空场景） */
  empty?: boolean
}

interface GridGroup {
  /** 组名（可选），作为每行第一个单元格，如「aa 组」 */
  label?: string
  items: GridItem[]
}

const props = defineProps<{
  /** 分组数据，每组渲染为一行 */
  groups: GridGroup[]
  /** 颜色循环表，按组索引取色 */
  palette: string[]
  /** 可选表头，长度应与每组最大列数一致；不传则不显示表头行 */
  header?: string[]
}>()

/** 是否存在组标签列 */
const hasLabel = computed(() => props.groups.some((group) => group.label))

/** 最大糖块数量，决定 grid 列数 */
const maxItems = computed(() => Math.max(...props.groups.map((group) => group.items.length)))

/** 整个表作为单一 grid，按最大列数分列 */
const gridTemplateColumns = computed(() => {
  const cols = `repeat(${maxItems.value}, minmax(0, 1fr))`
  return hasLabel.value ? `auto ${cols}` : cols
})

/** 按组索引取色 */
const colorOf = (gi: number) => props.palette[gi % props.palette.length]
</script>

<template>
  <div class="grid-table" :style="{ gridTemplateColumns }">
    <template v-if="header && header.length">
      <!-- 组名列位置：透明占位，维持与数据行同列数 -->
      <div v-if="hasLabel" />
      <div v-for="hi in maxItems" :key="`h-${hi}`" class="grid-header">
        {{ header[hi - 1] || '' }}
      </div>
    </template>
    <template v-for="(group, gi) in groups" :key="gi">
      <div
        v-if="hasLabel"
        class="grid-label"
        :style="{ '--label-bg': colorOf(gi) }"
      >
        {{ group.label }}
      </div>
      <template v-for="(item, i) in group.items" :key="`${gi}-${i}`">
        <div v-if="item.empty" class="grid-empty" />
        <InitialCard
          v-else
          :main="item.main"
          :sub="item.sub"
          :example="item.example"
          :reading="item.reading"
          :color="colorOf(gi)"
        />
      </template>
      <div
        v-for="n in maxItems - group.items.length"
        :key="`empty-${gi}-${n}`"
        class="grid-empty"
      />
    </template>
  </div>
</template>

<style scoped>
.grid-table {
  display: grid;
  gap: 10px;
  align-items: stretch;
}

.grid-label {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  border-radius: 10px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  background-color: color-mix(in srgb, var(--label-bg) 68%, #000);
}

.grid-empty {
  border-radius: 10px;
  background-color: var(--vp-c-bg-soft);
}

.grid-header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  border-radius: 10px;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  background-color: #454545;
}
</style>
