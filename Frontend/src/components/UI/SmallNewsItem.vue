<template>
  <div class="small-news-item">
    <div class="small-news-image"></div>
    <div class="small-news-content">
      <div class="small-news-date">{{ news.date }}</div>
      <div class="small-news-title">{{ news.title }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SmallNewsItem',
  props: {
    news: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.small-news-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.small-news-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.small-news-image {
  width: 100px;
  height: 80px;
  background-color: #e0e0e0;
  border-radius: 6px;
  flex-shrink: 0;
}

.small-news-content {
  flex: 1;
}

.small-news-date {
  font-size: 11px;
  color: #999;
  margin-bottom: 6px;
}

.small-news-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}
</style>
