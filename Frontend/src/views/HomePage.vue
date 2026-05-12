<template>
  <div class="home-page">
    <div class="content" :style="{ marginLeft: sidebarOpen ? '250px' : '0' }">
      <MainNews v-if="mainNews" :news="mainNews" />

      <h2 v-if="otherNews.length > 0" class="other-news-title">
        Другие новости
      </h2>

      <div v-if="otherNews.length > 0" class="news-grid">
        <SmallNewsItem v-for="news in otherNews" :key="news.id" :news="news" />
      </div>

      <div v-if="!mainNews && otherNews.length === 0" class="no-news">
        Новостей пока нет
      </div>
    </div>
  </div>
</template>

<script>
import MainNews from '../components/UI/MainNews.vue';
import SmallNewsItem from '../components/UI/SmallNewsItem.vue';
import newsData from '../news.json';

export default {
  name: 'HomePage',
  components: {
    MainNews,
    SmallNewsItem,
  },
  props: {
    sidebarOpen: Boolean,
  },
  data() {
    return {
      allNews: [],
    };
  },
  computed: {
    mainNews() {
      const main = this.allNews.find((news) => news.isMain === true);
      return main || (this.allNews.length > 0 ? this.allNews[0] : null);
    },
    otherNews() {
      if (!this.mainNews) return [];
      return this.allNews.filter((news) => news.id !== this.mainNews.id);
    },
  },
  mounted() {
    this.allNews = newsData;
  },
};
</script>

<style scoped>
.home-page {
  padding-top: 60px;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.content {
  padding: 30px;
  transition: margin-left 0.3s ease;
  max-width: 1200px;
  margin: 0 auto;
}

.other-news-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #1565c0;
  display: inline-block;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.no-news {
  text-align: center;
  padding: 50px;
  color: #999;
}
</style>
