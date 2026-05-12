<template>
  <div class="main-news">
    <div class="main-news-image"></div>
    <div class="main-news-content">
      <div class="main-news-date">{{ news.date }}</div>
      <div class="main-news-title">{{ news.title }}</div>
      <div class="main-news-description">{{ news.description }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MainNews',
  props: {
    news: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.main-news {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.main-news-image {
  width: 100%;
  height: 300px;
  background-color: #e0e0e0;
}

.main-news-content {
  padding: 20px;
}

.main-news-date {
  font-size: 13px;
  color: #999;
  margin-bottom: 10px;
}

.main-news-title {
  font-size: 24px;
  font-weight: bold;
  color: #1565c0;
  margin-bottom: 15px;
}

.main-news-description {
  font-size: 16px;
  color: #555;
  line-height: 1.5;
}
</style>
