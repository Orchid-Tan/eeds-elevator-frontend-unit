<template>
  <div v-if="loading" class="sso-status">
    <p>正在验证登录信息...</p>
  </div>
  <div v-else-if="error" class="sso-status error">
    <p>{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ssoLogin } from "@/api/auth";
import { ElMessage } from "element-plus";

const route = useRoute();
const router = useRouter();

const token = computed(() => String(route.query.token ?? ""));
const type = computed(() => String(route.query.type ?? ""));

const loading = ref(true);
const error = ref<string | null>(null);

async function handleSSO(): Promise<void> {
  if (!token.value || !type.value) {
    loading.value = false;
    error.value = "无效的登录链接，缺少认证参数";
    return;
  }

  try {
    const data = await ssoLogin({ token: token.value, type: type.value });
    localStorage.setItem("userInfo", JSON.stringify(data));
    await router.push("/");
  } catch {
    loading.value = false;
    error.value = "SSO 登录失败，请联系管理员";
    ElMessage.error("SSO 登录失败，请稍后重试");
  }
}

handleSSO();
</script>

<style scoped>
.sso-status {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-size: 16px;
  color: #409eff;
}

.sso-status.error {
  color: #f56c6c;
}
</style>
