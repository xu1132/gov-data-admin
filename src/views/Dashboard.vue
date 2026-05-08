<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <el-row :gutter="16" style="margin-bottom: 20px">
      <el-col :xs="12" :sm="6">
        <div class="stat-card">
          <div class="stat-info">
            <div class="stat-title">用户总数</div>
            <div class="stat-value">{{ stats.users }}</div>
          </div>
          <el-icon class="stat-icon"><User /></el-icon>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6">
        <div class="stat-card success">
          <div class="stat-info">
            <div class="stat-title">数据总量</div>
            <div class="stat-value">{{ stats.dataCount }}</div>
          </div>
          <el-icon class="stat-icon"><Document /></el-icon>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6">
        <div class="stat-card warning">
          <div class="stat-info">
            <div class="stat-title">今日访问</div>
            <div class="stat-value">{{ stats.todayVisits }}</div>
          </div>
          <el-icon class="stat-icon"><View /></el-icon>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6">
        <div class="stat-card danger">
          <div class="stat-info">
            <div class="stat-title">待处理事项</div>
            <div class="stat-value">{{ stats.pendingTasks }}</div>
          </div>
          <el-icon class="stat-icon"><Bell /></el-icon>
        </div>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="16" style="margin-bottom: 20px">
      <el-col :xs="24" :lg="16">
        <div class="page-card">
          <h3 style="margin-bottom: 16px">数据趋势</h3>
          <v-chart :option="lineChartOption" style="height: 300px" />
        </div>
      </el-col>
      <el-col :xs="24" :lg="8">
        <div class="page-card">
          <h3 style="margin-bottom: 16px">数据类型分布</h3>
          <v-chart :option="pieChartOption" style="height: 300px" />
        </div>
      </el-col>
    </el-row>

    <!-- 最近活动 -->
    <el-row>
      <el-col :span="24">
        <div class="page-card">
          <h3 style="margin-bottom: 16px">最近活动</h3>
          <el-timeline>
            <el-timeline-item
              v-for="(activity, index) in activities"
              :key="index"
              :timestamp="activity.time"
              :type="activity.type"
            >
              {{ activity.content }}
            </el-timeline-item>
          </el-timeline>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import VChart from 'echarts-for-vue'

// 统计数据
const stats = reactive({
  users: 12856,
  dataCount: 567890,
  todayVisits: 3421,
  pendingTasks: 28
})

// 折线图配置
const lineChartOption = reactive({
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['新增用户', '数据录入', '系统访问']
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: '新增用户',
      type: 'line',
      smooth: true,
      data: [120, 132, 101, 134, 90, 230, 210],
      itemStyle: { color: '#1890ff' }
    },
    {
      name: '数据录入',
      type: 'line',
      smooth: true,
      data: [220, 182, 191, 234, 290, 330, 310],
      itemStyle: { color: '#52c41a' }
    },
    {
      name: '系统访问',
      type: 'line',
      smooth: true,
      data: [150, 232, 201, 154, 160, 400, 350],
      itemStyle: { color: '#faad14' }
    }
  ]
})

// 饼图配置
const pieChartOption = reactive({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    orient: 'vertical',
    left: 'left'
  },
  series: [
    {
      name: '数据类型',
      type: 'pie',
      radius: '60%',
      data: [
        { value: 1048, name: '人口数据' },
        { value: 735, name: '经济数据' },
        { value: 580, name: '教育数据' },
        { value: 484, name: '医疗数据' },
        { value: 300, name: '交通数据' }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }
  ]
})

// 最近活动列表
const activities = [
  { content: '管理员 完成了人口数据批量导入', time: '2026-05-08 14:30', type: 'primary' },
  { content: '系统自动备份完成', time: '2026-05-08 12:00', type: 'success' },
  { content: '新用户 张三 注册账号', time: '2026-05-08 10:15', type: 'warning' },
  { content: '数据审核：经济统计报表已通过', time: '2026-05-07 16:45', type: 'primary' },
  { content: '系统升级至 v1.0.0', time: '2026-05-07 09:00', type: 'success' }
]
</script>

<style scoped>
.dashboard {
  /* 页面样式由全局样式提供 */
}
</style>
