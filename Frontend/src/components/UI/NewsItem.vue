<template>
  <div class="news-item">
    <div class="news-image-placeholder"></div>
    <div class="news-content">
      <div class="news-date">{{ news.date }}</div>
      <div class="news-title">{{ news.title }}</div>
      <div class="news-description">{{ news.description }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NewsItem',
  props: {
    news: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.news-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.news-image-placeholder {
  width: 120px;
  height: 120px;
  background-color: #e0e0e0;
  border-radius: 8px;
  flex-shrink: 0;
}

.news-content {
  flex: 1;
}

.news-date {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.news-title {
  font-size: 18px;
  font-weight: bold;
  color: #1565c0;
  margin-bottom: 12px;
}

.news-description {
  font-size: 14px;
  color: #555;
  line-height: 1.5;
}
</style>
