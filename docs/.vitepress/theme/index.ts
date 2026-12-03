// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import ImageCompareSlider from './components/ImageCompareSlider.vue'
import ImageCarousel from './components/ImageCarousel.vue'
import ImageZoom from './components/ImageZoom.vue'
import InitialGrid from './components/InitialGrid.vue'
import Jyutping from './components/Jyutping.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      // doc-after：文档正文之后挂载图片放大组件
      'doc-after': () => h(ImageZoom)
    })
  },
  enhanceApp({ app, router, siteData }) {
    app.component('ImageCompareSlider', ImageCompareSlider)
    app.component('ImageCarousel', ImageCarousel)
    app.component('ImageZoom', ImageZoom)
    app.component('InitialGrid', InitialGrid)
    app.component('Jyutping', Jyutping)
  }
} satisfies Theme
