<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** 主文本：声母 b / 韵母 aa / 假名 あ */
  main: string
  /** 副文本：IPA 音标，如 [p] / 罗马字，如 a */
  sub?: string
  /** 例字（可选，仅需主副文本时可省略） */
  example?: string
  /** 例字读音（粤拼），用于 ruby 注音 */
  reading?: string
  /** 卡片背景色 */
  color: string
}>()

/** 例字去除口语韵标记 * 后的文本 */
const baseExample = computed(() => (props.example ?? '').replace(/\*$/, ''))

/** 是否带口语韵标记 * */
const hasStar = computed(() => !!props.example && props.example.endsWith('*'))
</script>

<template>
  <div class="initial-card" :style="{ backgroundColor: color }">
    <div class="main">{{ main }}</div>
    <div v-if="sub" class="sub">{{ sub }}</div>
    <div v-if="example" class="example">
      <template v-if="reading">
        <ruby>{{ baseExample }}<rp>(</rp><rt>{{ reading }}</rt><rp>)</rp></ruby><span v-if="hasStar">*</span>
      </template>
      <template v-else>{{ example }}</template>
    </div>
  </div>
</template>

<style scoped>
.initial-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px 14px;
  border-radius: 10px;
  color: #fff;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.initial-card:hover {
  transform: scale(1.08);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  z-index: 1;
}

.main {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}

.sub {
  font-size: 13px;
  opacity: 0.9;
}

.example {
  font-size: 14px;
  margin-top: 2px;
}

.example ruby rt {
  font-size: 0.7em;
  color: #fff;
  opacity: 0.85;
}
</style>
