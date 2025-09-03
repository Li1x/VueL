<template>
    <section class="main">
        <ul class="todo-list">
        <li v-for="(item, index) in list" :key="item.id" class="todo">
            <div class="view">
            <span class="index">{{ index+1 }}</span> <label>{{ item.name }}</label>
            <button @click="handleDel(item.id)" class="destroy"></button>
            </div>
        </li>
        </ul>
    </section>
</template>

<script>
export default {
    data () {
        return {
        }
    },
    props: {
        list: {
            type: Array
        }
    },
    methods:{
        handleDel (id) {
            // console.log(id)
            this.$emit('del', id)
        }
    }

}
</script>

<style>

</style>