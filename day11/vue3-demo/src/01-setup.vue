<!-- setup 允许在script中直接编写组合式API
<script>
// setup
// 1. 执行时机 -> 早于beforeCreate
// 2. setup函数中, 获取不到this ( this是undefined )
// 3. 数据 和 函数, 需要在setup最后return, 才能在模板中使用
//  问题: 每次都要return 麻烦
//      通过setup语法糖简化代码
export default{
  setup(){
    // 数据
    const message = 'hello Vue3'
    // 函数
    const logMessage = () => {
      console.log(message);
    }
    console.log('setup函数', this)
    return{
      message,
      logMessage
    }
  },
  beforeCreate(){
    console.log('beforecreate函数');
  },

}
</script> -->

<script setup>
const message = 'hello Vue3'
const logMessage = () => {
  console.log(message);
}
</script>

<template>
  <div>{{ message }}</div>
  <button class="btn" @click="logMessage()">按钮</button>
</template>

<style scoped>

/* 按钮样式 */
.btn{
  display: block;
  /* width: 100px;
  height: 100px; */
  margin: 16px 0;
  padding: 12px 0;
  font-size: 16px;
  box-sizing: border-box;
}

header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
