import { createPinia } from 'pinia'
import { createApp } from 'vue'
import persist from 'pinia-plugin-persistedstate'
import App from './App.vue'

const pinia = createPinia() // 创建pinia实例
const app = createApp(App) // 创建根实例
app.use(pinia.use(persist)) // pinia插件安装
app.mount('#app') // 视图挂载
