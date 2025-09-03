<template>
  <div class="article-detail-page">
    <nav class="nav"><span @click="$router.back()" class="back">&lt;</span> 面经详情</nav>
    <header class="header">
      <h1>{{ this.articleDetial.stem }}</h1>
      <p>{{ this.articleDetial.createdAt }} | {{ this.articleDetial.views }} 浏览量 | {{ this.articleDetial.likeCount }} 点赞数</p>
      <p>
        <img
          :src="this.articleDetial.creatorAvatar"
          alt=""
        />
        <span>{{ this.articleDetial.creatorName }}</span>
      </p>
    </header>
    <main class="body">
      {{ this.articleDetial.content }}
    </main>
  </div>
</template>

<script>
// 请求地址: https://mock.boxuegu.com/mock/3083/articles/:id
// 请求方式: get
export default {
  name: "ArticleDetailPage",
  data() {
    return {
      articles: [
      {
        id: 1,
        creatorAvatar: 'https://i.pravatar.cc/150?img=3',
        creatorName: '张三',
        createdAt: '2025-08-20',
        stem: 'Vue3 学习心得',
        content: '最近在学习 Vue3，最大的感受就是组合式 API 比选项式更灵活，尤其是在逻辑复用上简直好用。',
        likeCount: 23,
        views: 189
      },
      {
        id: 2,
        creatorAvatar: 'https://i.pravatar.cc/150?img=5',
        creatorName: '李四',
        createdAt: '2025-08-18',
        stem: '前端工程化的重要性',
        content: '以前写项目都是手动引库，后来用了 webpack、vite 这些工具才发现，原来前端也可以这么自动化。',
        likeCount: 45,
        views: 356
      },
      {
        id: 3,
        creatorAvatar: 'https://i.pravatar.cc/150?img=8',
        creatorName: '王五',
        createdAt: '2025-08-15',
        stem: '如何准备前端面试',
        content: '刷题虽然重要，但更重要的是要把项目经历讲清楚，把你解决问题的思路展示出来。',
        likeCount: 78,
        views: 524
      },
      {
        id: 4,
        creatorAvatar: 'https://i.pravatar.cc/150?img=10',
        creatorName: '赵六',
        createdAt: '2025-08-10',
        stem: '浅谈 JavaScript 异步编程',
        content: '回调、Promise 和 async/await 是 JavaScript 异步编程的三种主要方式，各有优缺点，但最终 async/await 的可读性最强。',
        likeCount: 64,
        views: 421
      },
      {
        id: 5,
        creatorAvatar: 'https://i.pravatar.cc/150?img=12',
        creatorName: '小明',
        createdAt: '2025-08-08',
        stem: 'CSS 布局中的小技巧',
        content: 'Flex 和 Grid 是现代 CSS 布局的两大利器。特别是 Grid，在复杂布局中能极大简化代码。',
        likeCount: 39,
        views: 298
      },
      {
        id: 6,
        creatorAvatar: 'https://i.pravatar.cc/150?img=14',
        creatorName: '小红',
        createdAt: '2025-08-05',
        stem: 'Node.js 项目踩坑记录',
        content: '最近在写一个 Node.js 服务，遇到了内存泄漏问题，最后发现是全局变量没有清理干净导致的。',
        likeCount: 52,
        views: 334
      },
      {
        id: 7,
        creatorAvatar: 'https://i.pravatar.cc/150?img=16',
        creatorName: '程序猿小李',
        createdAt: '2025-08-02',
        stem: '为什么要学习算法？',
        content: '很多人觉得写业务不需要算法，但其实算法训练的是思维方式，能让你写出更高效的代码。',
        likeCount: 101,
        views: 743
      },
      {
        id: 8,
        creatorAvatar: 'https://i.pravatar.cc/150?img=18',
        creatorName: '小七',
        createdAt: '2025-07-30',
        stem: 'Git 使用中的常见问题',
        content: 'git reset、git revert、git rebase 这些命令经常被混淆，理解它们的区别对团队协作非常重要。',
        likeCount: 27,
        views: 190
      }
    ],
    articleDetial : {},
    }
  },
  created () {
    console.log(this.$route.params.id);
    // 根据id寻找对应的文章详情
    this.articleDetial = this.articles.find(item => item.id == this.$route.params.id)
  }
}
</script>

<style lang="less" scoped>
.article-detail-page {
  .nav {
    height: 44px;
    border-bottom: 1px solid #e4e4e4;
    line-height: 44px;
    text-align: center;
    .back {
      font-size: 18px;
      color: #666;
      position: absolute;
      left: 10px;
      top: 0;
      transform: scale(1, 1.5);
    }
  }
  .header {
    padding: 0 15px;
    p {
      color: #999;
      font-size: 12px;
      display: flex;
      align-items: center;
    }
    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }
  }
  .body {
    padding: 0 15px;
  }
}
</style>