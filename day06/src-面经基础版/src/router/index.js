import Vue from 'vue'
import VueRouter from "vue-router";
import Layout from "@/views/Layout.vue";
import Article from '@/views/Article.vue';
import Collect from '@/views/Collect.vue';
import Like from '@/views/Like.vue';
import User from '@/views/User.vue';
import ArticleDetail from '@/views/ArticleDetail.vue';
Vue.use(VueRouter)

const router = new VueRouter({
  mode : 'history',
  // /artical 路径 ---> Artical组件
  routes: [
    { 
      path : '/', 
      component : Layout,
      redirect : '/article',
      // children配置项中 配置规则
      // 准备二级路由出口
      children : [
          { 
            path : '/article', 
            component : Article 
          },
          {
            path : '/collect',
            component : Collect
          },
          {
            path : '/like',
            component : Like
          },
          {
            path : '/user',
            component : User
          }
      ]
    },
    { 
      path : '/detial/:id', 
      component : ArticleDetail 
    },
  ]
})

export default router