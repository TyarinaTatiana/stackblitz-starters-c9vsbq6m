<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="left-section">
        <button class="menu-btn" @click="toggleSidebar">
          <i class="mdi mdi-menu"></i>
        </button>
        <div class="logo">
          <i class="mdi mdi-bullhorn"></i>
          <span>Новости</span>
        </div>
      </div>

      <div class="right-section">
        <div class="search-container">
          <i class="mdi mdi-magnify"></i>
          <input type="text" placeholder="Поиск документа" />
        </div>

        <div v-if="isLoggedIn" class="user-info">
          <i class="mdi mdi-account-circle"></i>
          <span>{{ userDisplayName || userEmail }}</span>
          <button class="logout-btn" @click="logout">
            <i class="mdi mdi-logout"></i>
          </button>
        </div>

        <button v-else class="login-btn" @click="showLoginDialog = true">
          <i class="mdi mdi-login"></i>
          <span>Войти</span>
        </button>
      </div>
    </div>

    <LoginDialog
      :visible="showLoginDialog"
      @update:visible="showLoginDialog = $event"
      @login-success="onLoginSuccess"
    />
  </nav>
</template>

<script>
import LoginDialog from './LoginDialog.vue';
import UserService from '../../plugins/api/services/UserService.js';

export default {
  name: 'NavBar',
  components: {
    LoginDialog,
  },
  data() {
    return {
      showLoginDialog: false,
      isLoggedIn: false,
      userEmail: '',
      userDisplayName: '',
      currentUser: null,
    };
  },
  mounted() {
    this.checkAuthStatus();
    if (this.isLoggedIn) {
      this.loadCurrentUser();
    }
  },
  methods: {
    toggleSidebar() {
      this.$emit('toggle-sidebar');
    },
    checkAuthStatus() {
      const recordId = sessionStorage.getItem('recordId');
      const userEmail = sessionStorage.getItem('userEmail');
      const userFullName = sessionStorage.getItem('userFullName');

      if (recordId && userEmail) {
        this.isLoggedIn = true;
        this.userEmail = userEmail;
        if (userFullName) {
          this.userDisplayName = userFullName;
        }
      } else {
        this.isLoggedIn = false;
        this.userEmail = '';
        this.userDisplayName = '';
      }
    },
    async loadCurrentUser() {
      const userId = sessionStorage.getItem('userId');
      if (!userId) return;

      try {
        const user = await UserService.getUserById(userId);
        if (user && user.fields) {
          this.currentUser = user.fields;
          const name = user.fields.Name || '';
          const surname = user.fields.Surname || '';
          const patronymic = user.fields.Patronymic || '';

          this.userDisplayName = `${surname} ${name}`.trim();
          if (!this.userDisplayName) {
            this.userDisplayName = this.userEmail;
          }

          sessionStorage.setItem('userFullName', this.userDisplayName);
          sessionStorage.setItem('userName', name);
          sessionStorage.setItem('userSurname', surname);
          sessionStorage.setItem('userPatronymic', patronymic);
        }
      } catch (error) {
        console.error('Ошибка загрузки currentUser:', error);
        this.userDisplayName = this.userEmail;
      }
    },
    logout() {
      sessionStorage.removeItem('recordId');
      sessionStorage.removeItem('userId');
      sessionStorage.removeItem('userEmail');
      sessionStorage.removeItem('userFullName');
      sessionStorage.removeItem('userName');
      sessionStorage.removeItem('userSurname');
      sessionStorage.removeItem('userPatronymic');

      this.isLoggedIn = false;
      this.userEmail = '';
      this.userDisplayName = '';
      this.currentUser = null;

      window.location.reload();
    },
    onLoginSuccess() {
      this.checkAuthStatus();
      this.loadCurrentUser();
    },
  },
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: #1565c0;
  color: white;
  height: 60px;
  z-index: 1000;
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.left-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.menu-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: bold;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-container {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 6px 12px;
}

.search-container i {
  margin-right: 8px;
  font-size: 16px;
}

.search-container input {
  background: none;
  border: none;
  color: white;
  outline: none;
  width: 200px;
}

.search-container input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-info i {
  font-size: 24px;
}

.login-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 6px 16px;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.login-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.logout-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 20px;
  display: flex;
  align-items: center;
  margin-left: 8px;
}

.logout-btn:hover {
  opacity: 0.8;
}
</style>
