<template>
  <div class="login-container">
    <div class="login-box">
      <div class="title">欢迎登录</div>
      <el-form ref="loginForm" :model="formData" class="login-form" @submit.prevent>
        <el-form-item prop="username">
          <el-input v-model="formData.username" type="text" placeholder="请输入用户名或者手机号" autocomplete="off" @focus="handleFocus($event)" @blur="handleBlur($event)">
            <template slot="prefix">
              <span class="input-prefix">U</span>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input v-model="formData.password" type="password" placeholder="请输入密码" autocomplete="off" @focus="handleFocus($event)" @blur="handleBlur($event)">
            <template slot="prefix">
              <span class="input-prefix">P</span>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" class="login-btn" :loading="loading" @click="login">
            登录
          </el-button>
        </el-form-item>
      </el-form>

    </div>
  </div>
</template>

<script>
// import request from '@/utils/request.js'
// import { userAuthStore } from '@/store/userAuthStore.js'
// import navigations from '@/router/navigations.js'
import enumList from "../application/enumList";
import auth from "plat/src/utils/auth";

export default {
  name: 'Login',
  data() {
    return {
      formData: {
        username: '',
        password: ''
      },
      loading: false
    }
  },
  created() {
    // this.userAuth = userAuthStore();
  },
  mounted() {
    console.log(11, '/' + enumList[0].code)
    console.log(22, this.$router.push)
  },
  methods: {
    async login() {
      this.loading = true;
      try {
        const res = await window.EWebPlat.platService(studentManagementWebView.base.baseLogin, this.formData);
        if (res.code != 200) {
          this.$message.error(res.msg);
          return;
        }

        await auth.loadMenuInfo();
        console.log(123675765)
        window.EWebPlat.store.dispatch('setToken', res.data.token);
        this.$store.dispatch("setUserMsg", Object.assign({}, res.data));
        this.$router.push('/' + enumList[0].code);
      } catch (e) {
        // handle error if needed
      } finally {
        this.loading = false;
      }
    },
    handleFocus(event) {
      if (event && event.target && event.target.parentElement) {
        event.target.parentElement.classList.add('focused');
      }
    },
    handleBlur(event) {
      if (event && event.target && event.target.parentElement) {
        event.target.parentElement.classList.remove('focused');
      }
    }
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  background: linear-gradient(45deg, #f3f4f6, #e9ecef);
  overflow: hidden;
}

.login-box {
  width: 380px;
  padding: 40px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.title {
  text-align: center;
  font-size: 24px;
  color: #333;
  margin-bottom: 30px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-prefix {
  font-size: 16px;
  color: #666;
  margin-right: 8px;
}


.el-input:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 239, 0.1);
}

.focused .el-input {
  border-color: #409eff;
}

.remember-forgot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16px 0;
}

.remember-me {
  color: #666;
}

.forgot-password {
  color: #409eff;
  text-decoration: none;
}

.login-btn {
  width: 100%;
  height: 40px;
  background: #409eff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.login-btn:hover {
  background: #357abd;
}

.register-link {
  text-align: center;
  color: #666;
  font-size: 14px;
}
</style>
