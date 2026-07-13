<template>
  <div class="home-view">
    <!-- Stat Cards -->
    <div class="stats-grid">
      <el-card
        v-for="stat in stats"
        :key="stat.label"
        shadow="hover"
        class="stat-card"
      >
        <div class="stat-icon-wrap" :style="{ background: stat.color }">
          <el-icon class="stat-icon"><component :is="stat.icon" /></el-icon>
        </div>
        <div class="stat-value" :style="{ color: stat.color }">
          {{ stat.value }}
        </div>
        <div class="stat-label">{{ stat.label }}</div>
      </el-card>
    </div>

    <!-- Enterprise Info -->
    <el-card class="info-card" shadow="never">
      <template #header>
        <div class="info-header">
          <span class="info-title">企业基本信息</span>
        </div>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="企业名称">
          某某电梯工程有限公司
        </el-descriptions-item>
        <el-descriptions-item label="企业法人"> 张三 </el-descriptions-item>
        <el-descriptions-item label="负责人"> 李四 </el-descriptions-item>
        <el-descriptions-item label="联系电话">
          021-12345678
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { Component } from "vue";
import { Document, TrendCharts, User, List } from "@element-plus/icons-vue";

interface StatItem {
  label: string;
  value: string;
  icon: Component;
  color: string;
}

const stats: StatItem[] = [
  {
    label: "维保合同数量",
    value: "42",
    icon: Document,
    color: "var(--el-color-primary)",
  },
  {
    label: "维保电梯数量",
    value: "156",
    icon: TrendCharts,
    color: "var(--el-color-success)",
  },
  {
    label: "维保人员数量",
    value: "28",
    icon: User,
    color: "var(--el-color-warning)",
  },
  {
    label: "维保工单数量",
    value: "89",
    icon: List,
    color: "var(--el-color-danger)",
  },
];
</script>

<style scoped>
.home-view {
  /* max-width: 1200px; */
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  text-align: center;
  transition: transform 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
}

.stat-icon-wrap {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 14px;
  background: var(--el-color-primary-light-9);
}

.stat-icon {
  font-size: 24px;
  color: #fff;
}

.stat-value {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: var(--el-text-color-secondary);
}

/* ---- Info Card ---- */
.info-card {
  margin-top: 8px;
}

.info-header {
  display: flex;
  align-items: center;
}

.info-title {
  font-size: 16px;
  font-weight: 600;
  padding-left: 10px;
  border-left: 3px solid var(--el-color-primary);
  line-height: 1.2;
}
</style>
