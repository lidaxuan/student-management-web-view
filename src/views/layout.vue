<template>
  <div height="100%">
    <Application @dropdownHandleCommand="dropdownHandleCommand">
      <template v-slot:appIcon>
        <img :src="logoImg" height="32" class="mr-8 mt-4" alt="">
      </template>
      <template v-slot:actionBar>
        <div class="layout-top-box flex  ai-center" style="">
          <i class="fs-23 el-icon-circle-plus-outline mr-20 cursor-p" @click="creatCustomer" style="color: #7E84A3"/>
        </div>
      </template>

    </Application>

    <HeaderAdd ref="headerAdd"></HeaderAdd>
    <!-- 引导页 -->
  </div>
</template>

<script>
import Application from "ui@/components/newLayouts";
import {getStatus} from "@/application/statusData";
import {LocalStorageManager} from "@/utils/storageManager";
import {mapGetters} from "vuex";
import EWebPlat from "plat";

window.EWebPlat.dropdownHandleCommand = (val) => {
  if (val == "logout") {
    window.EWebPlat.windowLogout();
  } else if (val == "logoutClouds") {
    window.EWebPlat.windowLogout();
  } else {
    console.log(val);
  }
};
export default {
  name: "App",
  components: {Application},
  computed: {
    logoImg: () => {
      return require("@/static/img/gdt.png");
    },
    ...mapGetters(["routerCode", "appConfig", "userMsg"])
  },
  watch: {
    "$route": {
      handler(newVal, oldVal) {
        if (newVal?.path != oldVal?.path) {
          this.$store.dispatch("setCode", "");
          if (["chatWidget", "billing", "integration", "configuration"].includes(newVal.query.code)) {
            this.$store.dispatch("setCode", newVal.query.code);
          }
        }
      },
      deep: true, // 深度
      immediate: true // 立即执行
    }
  },
  data() {
    return {};
  },
  async created() {
    window.EWebPlat.dropdownHandleCommand = (val) => {
      if (val == "logout") {
        window.EWebPlat.windowLogout();
      } else if (val == "logoutClouds") {
        window.EWebPlat.windowLogout();
      } else {
        console.log(val);
      }
    };
  },
  async mounted() {
    //父级
    window.addEventListener("message", (event) => {
      if (event.data && event.data.type == "avatarSrc") {
        this.appConfig.avatarSrc = event.data.data.avatarSrc || ""; //"https://gimg3.baidu.com/search/src=http%3A%2F%2Fpics4.baidu.com%2Ffeed%2Ff31fbe096b63f624e3bc90fdc90c3ef5184ca3c5.jpeg%40f_auto%3Ftoken%3D631d012f512a15a5524625739d8738a8&refer=http%3A%2F%2Fwww.baidu.com&app=2021&size=f360,240&n=0&g=0n&q=75&fmt=auto?sec=1712768400&t=c2de8153fb5c4c1051358eddc7addb4f"
        this.$store.dispatch("setAppConfig", this.appConfig);
        this.$nextTick(() => {
          getStatus(LocalStorageManager.get(LocalStorageManager.customerStatus));
        });
      }
      if (event.data && event.data.type == "changeUserName") {
        this.userMsg.userName = event.data.data.userName || "";
        this.$store.dispatch("setUserMsg", Object.assign({}, this.userMsg));
      }
    });
  },
  methods: {
    creatCustomer() {
      this.$refs.headerAdd.open();
    },
  }
};
</script>
<style lang="scss" scoped>
@media only screen and (max-width: 460px) {
  .layout {
    max-width: 460px !important;
    min-width: 320px !important;
  }
}

</style>

<style lang="scss">
</style>
