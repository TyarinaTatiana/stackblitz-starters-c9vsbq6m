<template>
  <div>
    <NavBar @toggle-sidebar="toggleSidebar" />
    <SideBar ref="sidebar" />
    <router-view :sidebarOpen="sidebarOpen" />
  </div>
</template>

<script>
import NavBar from './src/components/UI/NavBar.vue';
import SideBar from './src/components/UI/SideBar.vue';
import HomePage from './src/views/HomePage.vue';

export default {
  name: 'App',
  components: {
    NavBar,
    SideBar,
    HomePage,
  },
  data() {
    return {
      sidebarOpen: true,
    };
  },
  mounted() {
    const saved = localStorage.getItem('sidebarCollapsed');
    if (saved !== null) {
      this.sidebarOpen = saved === 'false';
    }
    this.$watch(
      () => this.$refs.sidebar?.isCollapsed,
      (val) => {
        this.sidebarOpen = !val;
      }
    );
  },
  methods: {
    toggleSidebar() {
      this.$refs.sidebar?.toggleCollapse();
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
