<template>
    <div class="my-tag">
        <input 
        v-if="isEdit" 
        v-focus 
        ref="inp" 
        @blur="
        isEdit = false" 
        :value="value" 
        @keyup.enter="handleEnter"
        class="input" type="text" placeholder="输入标签" />
        <div v-else @dblclick="handleClick" class="text">
            {{ value }}
        </div>
</div>
</template>

<script>
export default {
    props : {
        value : String
    },
    data () {
        return {
            isEdit : false
        }
    },
    methods : {
        handleClick(){
            this.isEdit = true
            // this.$nextTick(() => {
            //     this.$refs.inp.focus()
            // })
        },
        handleEnter(e){
            if(e.target.value.trim() === ''){
                return alert('输入内容不能为空')
            }
            console.log('回车了')
            console.log(e.target.value)
            this.$emit('input', e.target.value)
            this.isEdit = false
        }
    },

}
</script>

<style lang="less" scoped>
.my-tag {
cursor: pointer;
.input {
    appearance: none;
    outline: none;
    border: 1px solid #ccc;
    width: 100px;
    height: 40px;
    box-sizing: border-box;
    padding: 10px;
    color: #666;
    &::placeholder {
    color: #666;
    }
}
}
</style>