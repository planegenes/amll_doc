<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import mediumZoom from 'medium-zoom'

type Zoom = ReturnType<typeof mediumZoom>

let zoom: Zoom | null = null

/** 选择器：仅文档正文内的图片 */
const SELECTOR = '.vp-doc img'

/** 绑定 medium-zoom */
function bindZoom() {
  // 先解绑旧的，避免路由切换后重复绑定
  zoom?.detach()
  zoom = mediumZoom(SELECTOR, {
    margin: 24,
    background: 'rgba(0, 0, 0, 0.75)'
  })
}

const route = useRoute()

onMounted(() => {
  // 等 DOM 渲染完成后再选中图片
  requestAnimationFrame(bindZoom)
})

// 路由切换后重新绑定（旧图片已销毁）
watch(
  () => route.path,
  () => {
    requestAnimationFrame(bindZoom)
  }
)

onUnmounted(() => {
  zoom?.detach()
  zoom = null
})
</script>

<script lang="ts">
export default { name: 'ImageZoom' }
</script>

<template>
  <!-- 纯逻辑组件，不渲染任何内容 -->
</template>
