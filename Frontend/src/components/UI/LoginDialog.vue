<template>
  <v-dialog v-model="dialogVisible" max-width="450px" persistent>
    <v-card class="login-card" elevation="24">
      <v-card-title class="login-title">
        <div class="tabs">
          <button
            :class="['tab', { active: activeTab === 'login' }]"
            @click="activeTab = 'login'"
          >
            Войти
          </button>
          <button
            :class="['tab', { active: activeTab === 'register' }]"
            @click="activeTab = 'register'"
          >
            Зарегистрироваться
          </button>
        </div>
      </v-card-title>

      <v-card-text class="login-content">
        <v-text-field
          v-model="email"
          label="Email"
          type="email"
          variant="outlined"
          density="comfortable"
          placeholder="example@mail.ru"
          class="mb-4"
          :error="!!errorMessage && activeTab === 'login'"
        ></v-text-field>

        <v-text-field
          v-model="password"
          label="Пароль"
          type="password"
          variant="outlined"
          density="comfortable"
          placeholder="••••••••"
          class="mb-2"
          :error="!!errorMessage && activeTab === 'login'"
        ></v-text-field>

        <v-alert
          v-if="errorMessage && activeTab === 'login'"
          type="error"
          variant="tonal"
          density="compact"
          class="mt-3 mb-2"
        >
          {{ errorMessage }}
        </v-alert>
      </v-card-text>

      <v-card-actions class="login-actions">
        <v-spacer></v-spacer>
        <v-btn variant="text" @click="closeDialog" class="cancel-btn">
          Отмена
        </v-btn>
        <v-btn
          color="#1565c0"
          variant="flat"
          @click="login"
          :loading="loading"
          class="login-btn"
        >
          Войти
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import LoginService from '../../plugins/api/services/LoginService.js';
import UserService from '../../plugins/api/services/UserService.js';

export default {
  name: 'LoginDialog',
  props: {
    visible: Boolean,
  },
  data() {
    return {
      email: '',
      password: '',
      loading: false,
      errorMessage: '',
      activeTab: 'login',
      loginService: null,
      userService: null,
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(value) {
        if (!value) this.$emit('update:visible', value);
      },
    },
  },
  created() {
    this.loginService = LoginService;
    this.userService = UserService;
  },
  methods: {
    async login() {
      if (!this.email || !this.password) {
        this.errorMessage = 'Заполните все поля';
        return;
      }

      this.loading = true;
      this.errorMessage = '';

      try {
        const result = await this.loginService.authorizationUser(
          this.email,
          this.password
        );

        if (result.recordId) {
          sessionStorage.setItem('recordId', result.recordId);
          sessionStorage.setItem('userId', result.userId);
          sessionStorage.setItem('userEmail', this.email);
        }

        if (result.userId) {
          try {
            const currentUser = await this.userService.getUserById(
              result.userId
            );
            console.log('Current user loaded:', currentUser);

            if (currentUser && currentUser.fields) {
              sessionStorage.setItem('userName', currentUser.fields.Name || '');
              sessionStorage.setItem(
                'userSurname',
                currentUser.fields.Surname || ''
              );
              sessionStorage.setItem(
                'userPatronymic',
                currentUser.fields.Patronymic || ''
              );
              sessionStorage.setItem(
                'userFullName',
                `${currentUser.fields.Name || ''} ${
                  currentUser.fields.Surname || ''
                }`.trim()
              );
            }
          } catch (userError) {
            console.error('Ошибка загрузки данных пользователя:', userError);
          }
        }

        this.$emit('login-success', result);
        this.closeDialog();

        window.location.reload();
      } catch (error) {
        this.errorMessage = error.message || 'Ошибка авторизации';
      } finally {
        this.loading = false;
      }
    },
    closeDialog() {
      this.email = '';
      this.password = '';
      this.errorMessage = '';
      this.activeTab = 'login';
      this.$emit('update:visible', false);
    },
  },
};
</script>

<style scoped>
.login-card {
  border-radius: 16px !important;
  overflow: hidden;
  background: white !important;
}

.login-title {
  padding: 24px 24px 0 24px !important;
  border-bottom: none;
}

.tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid #e0e0e0;
  width: 100%;
}

.tab {
  background: none;
  border: none;
  padding: 12px 0;
  font-size: 18px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.tab.active {
  color: #1565c0;
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #1565c0;
}

.tab:hover {
  color: #1565c0;
}

.login-content {
  padding: 24px !important;
  background: white;
}

.login-actions {
  padding: 8px 24px 24px 24px !important;
  background: white;
}

.cancel-btn {
  text-transform: none !important;
  font-weight: 500 !important;
  color: #666 !important;
}

.login-btn {
  text-transform: none !important;
  font-weight: 600 !important;
  padding: 6px 20px !important;
  border-radius: 8px !important;
  background-color: #1565c0 !important;
  color: white !important;
}

.login-btn:hover {
  background-color: #0d47a1 !important;
}

:deep(.v-field--variant-outlined .v-field__outline) {
  color: #e0e0e0;
}

:deep(.v-field--focused .v-field__outline) {
  color: #1565c0 !important;
}

:deep(.v-label) {
  color: #888 !important;
}

:deep(.v-field--focused .v-label) {
  color: #1565c0 !important;
}
</style>
