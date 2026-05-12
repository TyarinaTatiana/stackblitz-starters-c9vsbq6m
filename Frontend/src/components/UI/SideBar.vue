<template>
  <div
    class="sidebar"
    :class="{ collapsed: isCollapsed }"
    v-show="!isCollapsed"
  >
    <div class="sidebar-item active">
      <div class="icon home-icon">
        <i class="mdi mdi-home"></i>
      </div>
      <span>Последние новости</span>
    </div>
    <div class="sidebar-item">
      <div class="icon popular-icon">
        <i class="mdi mdi-fire"></i>
      </div>
      <span>Самые просматриваемые</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SideBar',
  data() {
    return {
      isCollapsed: false,
    };
  },
  mounted() {
    const saved = localStorage.getItem('sidebarCollapsed');
    if (saved !== null) {
      this.isCollapsed = saved === 'true';
    }
  },
  methods: {
    toggleCollapse() {
      this.isCollapsed = !this.isCollapsed;
      localStorage.setItem('sidebarCollapsed', this.isCollapsed);
    },
  },
};
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 60px;
  width: 250px;
  height: calc(100% - 60px);
  background-color: white;
  border-right: 1px solid #e0e0e0;
  overflow-y: auto;
  z-index: 900;
}

.sidebar-item {
  display: flex;
  align-items: center;
  padding: 14px 20px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.sidebar-item:hover {
  background-color: #f0f7ff;
}

.sidebar-item.active {
  background-color: #e3f2fd;
  border-right: 3px solid #1565c0;
}

.icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  margin-right: 12px;
}

.icon i {
  color: white;
  font-size: 18px;
}

.home-icon {
  background-color: #1565c0;
}

.popular-icon {
  background-color: #9e9e9e;
}

.sidebar-item span {
  font-size: 14px;
  color: #333;
}
</style>
