<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** 声母/辅音，如 b；零声母可省略 */
  initial?: string
  /** 韵母/元音，如 aa */
  final: string
  /** 音调 1-6（粤语专用），支持单调（如 6）或变调双调（如 "6-2"）；不传则只显示拉丁注音 */
  tone?: number | string
}>()

/** 解析为调号数组，每个元素独立渲染为一个 .tone */
const toneList = computed(() => {
  if (props.tone === undefined) return []
  return String(props.tone).split('-').filter(Boolean)
})
</script>

<template>
  <span class="jyutping">
    <span v-if="initial" class="initial">{{ initial }}</span><span class="final">{{ final }}</span>
    <template v-for="t in toneList" :key="t">
      <span class="tone" :class="`tone-${t}`">
        <span class="mark">-</span><span class="num">{{ t }}</span>
      </span>
    </template>
  </span>
</template>

<style scoped>
.jyutping {
  display: inline-flex;
  align-items: baseline;
}

.tone {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  height: 1em;
  margin-left: 0.12em;
}

.tone .mark,
.tone .num {
  position: relative;
  line-height: 1;
}

/* 旋转轴心：短横线左端垂直中心 */
.tone .mark {
  transform-origin: left center;
}

.tone .num {
  margin-left: 0.04em;
}

/* 六调：短线（- 字符）方向 + 短线/数字共同垂直位置（-25%/0/25%） */
.tone-1 .mark, .tone-1 .num { top: -25%; }
.tone-2 .mark, .tone-2 .num { top: -25%; }
.tone-2 .mark { transform: rotate(-28deg); }
.tone-3 .mark, .tone-3 .num { top: 0; }
.tone-4 .mark, .tone-4 .num { top: 25%; }
.tone-4 .mark { transform: rotate(28deg); }
.tone-5 .mark, .tone-5 .num { top: 0; }
.tone-5 .mark { transform: rotate(-28deg); }
.tone-6 .mark, .tone-6 .num { top: 25%; }
</style>
