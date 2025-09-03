import { ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

// 定义Store
// defineStore( 仓库的唯一标识, () => { ... } )、
export const useChannelStore = defineStore('channel', () => {
  // 声明数据
  const channelList = ref([])
  // 声明操作数据的方法
  const getList = async () => {
    const {data : {data}} = await axios.get('http://geek.itheima.net/v1_0/channels')
    channelList.value = data
    console.log(channelList.value);
  }
  // 声明getters相关

  return {
    channelList,
    getList
  }
})
