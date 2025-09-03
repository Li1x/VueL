<template>
  <!-- 主体区域 -->
  <section id="app">
    <TodoHeader @add="handleAdd"></TodoHeader>
    <TodoMain @del="handleDel" :list="list"></TodoMain>
    <TodoFooter @clear="handleClear" :list="list"></TodoFooter>
  </section>
</template>

<script>
import TodoHeader from './components/TodoHeader.vue'
import TodoMain from './components/TodoMain.vue'
import TodoFooter from './components/TodoFooter.vue'


// 渲染功能
// 1. 提供数据 ---> 提供在公共的父组件 App.vue
export default {
  data () {
    return {
      list: JSON.parse(localStorage.getItem('list')) || [
        {id: 1, name: '吃饭'},
        {id: 2, name: '睡觉'},
        {id: 3, name: '打豆豆'}
      ]
    }
  },
  methods: {
    handleAdd (todoName) {
      this.list.push({
        id: this.list.length + 1,
        name: todoName
      })
    },
    handleDel (id) {
      this.list = this.list.filter(item => item.id !== id)
    },
    handleClear () {
      // 清空 list 数组
      this.list = []
    }
  },
  watch : {
    list : {
      deep : true,
      handler (newValue) {
        localStorage.setItem('list', JSON.stringify(newValue))
      }
    }
  },
  components: {
    TodoHeader,
    TodoMain,
    TodoFooter
  }
}
</script>

<style>

</style>
