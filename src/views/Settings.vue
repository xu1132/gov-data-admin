<template>
  <div class="settings">
    <el-tabs v-model="activeTab">
      <!-- 基本设置 -->
      <el-tab-pane label="基本设置" name="basic">
        <div class="page-card">
          <h3 style="margin-bottom: 20px">系统基本设置</h3>
          <el-form :model="basicForm" label-width="120px" style="max-width: 600px">
            <el-form-item label="系统名称">
              <el-input v-model="basicForm.systemName" />
            </el-form-item>
            <el-form-item label="系统版本">
              <el-input v-model="basicForm.version" disabled />
            </el-form-item>
            <el-form-item label="系统语言">
              <el-select v-model="basicForm.language" style="width: 100%">
                <el-option label="简体中文" value="zh-CN" />
                <el-option label="English" value="en-US" />
              </el-select>
            </el-form-item>
            <el-form-item label="时区设置">
              <el-select v-model="basicForm.timezone" style="width: 100%">
                <el-option label="UTC+8 (北京时间)" value="UTC+8" />
                <el-option label="UTC+0 (格林威治)" value="UTC+0" />
              </el-select>
            </el-form-item>
            <el-form-item label="系统公告">
              <el-input
                v-model="basicForm.announcement"
                type="textarea"
                :rows="4"
                placeholder="请输入系统公告内容"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveBasic">保存设置</el-button>
              <el-button @click="resetBasic">重置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>

      <!-- 安全设置 -->
      <el-tab-pane label="安全设置" name="security">
        <div class="page-card">
          <h3 style="margin-bottom: 20px">安全与权限设置</h3>
          <el-form :model="securityForm" label-width="140px" style="max-width: 600px">
            <el-form-item label="登录失败限制">
              <el-input-number v-model="securityForm.maxLoginAttempts" :min="3" :max="10" />
              <span style="margin-left: 10px; color: #999">次后锁定账号</span>
            </el-form-item>
            <el-form-item label="锁定时间">
              <el-input-number v-model="securityForm.lockoutDuration" :min="5" :max="60" />
              <span style="margin-left: 10px; color: #999">分钟</span>
            </el-form-item>
            <el-form-item label="密码最小长度">
              <el-input-number v-model="securityForm.minPasswordLength" :min="6" :max="20" />
            </el-form-item>
            <el-form-item label="密码有效期">
              <el-input-number v-model="securityForm.passwordExpiry" :min="0" :max="365" />
              <span style="margin-left: 10px; color: #999">天（0 表示永不过期）</span>
            </el-form-item>
            <el-form-item label="双因素认证">
              <el-switch v-model="securityForm.twoFactorAuth" />
            </el-form-item>
            <el-form-item label="操作日志">
              <el-switch v-model="securityForm.operationLog" />
              <span style="margin-left: 10px; color: #999">记录用户操作日志</span>
            </el-form-item>
            <el-form-item label="IP 白名单">
              <el-switch v-model="securityForm.ipWhitelist" />
              <span style="margin-left: 10px; color: #999">启用后仅允许白名单 IP 访问</span>
            </el-form-item>
            <el-form-item v-if="securityForm.ipWhitelist" label="白名单 IP">
              <el-input
                v-model="securityForm.whitelistIps"
                type="textarea"
                :rows="3"
                placeholder="每行一个 IP 地址"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveSecurity">保存设置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>

      <!-- 通知设置 -->
      <el-tab-pane label="通知设置" name="notification">
        <div class="page-card">
          <h3 style="margin-bottom: 20px">通知与提醒设置</h3>
          <el-form :model="notificationForm" label-width="140px" style="max-width: 600px">
            <el-form-item label="邮件通知">
              <el-switch v-model="notificationForm.emailEnabled" />
            </el-form-item>
            <el-form-item label="SMTP 服务器">
              <el-input v-model="notificationForm.smtpServer" placeholder="smtp.example.com" />
            </el-form-item>
            <el-form-item label="SMTP 端口">
              <el-input v-model="notificationForm.smtpPort" placeholder="465" />
            </el-form-item>
            <el-form-item label="发件人邮箱">
              <el-input v-model="notificationForm.fromEmail" placeholder="noreply@example.com" />
            </el-form-item>
            <el-form-item label="系统消息">
              <el-switch v-model="notificationForm.systemMessage" />
              <span style="margin-left: 10px; color: #999">启用系统内消息通知</span>
            </el-form-item>
            <el-form-item label="数据变更通知">
              <el-switch v-model="notificationForm.dataChangeNotify" />
              <span style="margin-left: 10px; color: #999">数据变更时通知相关人员</span>
            </-form-item>
            <el-form-item label="审核提醒">
              <el-switch v-model="notificationForm.auditReminder" />
              <span style="margin-left: 10px; color: #999">有待审核数据时提醒</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveNotification">保存设置</el-button>
              <el-button @click="handleTestEmail">测试邮件</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>

      <!-- 备份设置 -->
      <el-tab-pane label="备份与恢复" name="backup">
        <div class="page-card">
          <h3 style="margin-bottom: 20px">数据备份与恢复</h3>
          <el-alert
            title="定期备份是保障数据安全的重要措施，建议每天自动备份一次。"
            type="info"
            :closable="false"
            style="margin-bottom: 20px"
          />
          <el-form :model="backupForm" label-width="140px" style="max-width: 600px">
            <el-form-item label="自动备份">
              <el-switch v-model="backupForm.autoBackup" />
              <span style="margin-left: 10px; color: #999">启用每日自动备份</span>
            </el-form-item>
            <el-form-item label="备份时间">
              <el-time-picker
                v-model="backupForm.backupTime"
                format="HH:mm"
                value-format="HH:mm"
                placeholder="选择时间"
              />
            </el-form-item>
            <el-form-item label="保留天数">
              <el-input-number v-model="backupForm.retentionDays" :min="7" :max="365" />
              <span style="margin-left: 10px; color: #999">天后自动清理旧备份</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveBackup">保存设置</el-button>
              <el-button type="success" @click="handleManualBackup">立即备份</el-button>
              <el-button type="warning" @click="handleRestore">数据恢复</el-button>
            </el-form-item>
          </el-form>

          <!-- 备份历史 -->
          <h4 style="margin: 30px 0 16px">备份历史</h4>
          <el-table :data="backupHistory" stripe>
            <el-table-column prop="name" label="备份名称" min-width="180" />
            <el-table-column prop="size" label="大小" width="100" align="center" />
            <el-table-column prop="time" label="备份时间" width="180" />
            <el-table-column prop="type" label="类型" width="100">
              <template #default="{ row }">
                <el-tag :type="row.type === '自动' ? 'success' : 'primary'" size="small">
                  {{ row.type }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="160" align="center">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleDownloadBackup(row)">下载</el-button>
                <el-button type="warning" link @click="handleRestoreFromBackup(row)">恢复</el-button>
                <el-button type="danger" link @click="handleDeleteBackup(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 关于系统 -->
      <el-tab-pane label="关于系统" name="about">
        <div class="page-card">
          <h3 style="margin-bottom: 20px">关于政务数据管理后台</h3>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="系统名称">政务数据管理后台</el-descriptions-item>
            <el-descriptions-item label="系统版本">v1.0.0</el-descriptions-item>
            <el-descriptions-item label="技术栈">Vue 3 + Vite + Element Plus</el-descriptions-item>
            <el-descriptions-item label="Node.js 版本">{{ nodeVersion }}</el-descriptions-item>
            <el-descriptions-item label="浏览器信息">{{ browserInfo }}</el-descriptions-item>
            <el-descriptions-item label="运行环境">
              <el-tag type="success">生产环境</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="最后更新">2026-05-08</el-descriptions-item>
          </el-descriptions>

          <h4 style="margin: 30px 0 16px">功能模块</h4>
          <el-tag v-for="module in modules" :key="module" style="margin: 4px">{{ module }}</el-tag>

          <h4 style="margin: 30px 0 16px">预留扩展</h4>
          <el-timeline>
            <el-timeline-item timestamp="规划中" type="warning">RBAC 权限控制系统</el-timeline-item>
            <el-timeline-item timestamp="规划中" type="warning">文件上传与管理</el-timeline-item>
            <el-timeline-item timestamp="规划中" type="warning">数据导入导出（Excel/CSV）</el-timeline-item>
            <el-timeline-item timestamp="规划中" type="warning">大屏可视化模块</el-timeline-item>
            <el-timeline-item timestamp="规划中" type="warning">多租户支持</el-timeline-item>
          </el-timeline>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('basic')
const nodeVersion = ref('v22.20.0')
const browserInfo = ref(navigator.userAgent.substring(0, 80) + '...')

// 基本设置
const basicForm = reactive({
  systemName: '政务数据管理后台',
  version: 'v1.0.0',
  language: 'zh-CN',
  timezone: 'UTC+8',
  announcement: '欢迎使用政务数据管理后台系统。'
})

// 安全设置
const securityForm = reactive({
  maxLoginAttempts: 5,
  lockoutDuration: 15,
  minPasswordLength: 8,
  passwordExpiry: 90,
  twoFactorAuth: false,
  operationLog: true,
  ipWhitelist: false,
  whitelistIps: ''
})

// 通知设置
const notificationForm = reactive({
  emailEnabled: true,
  smtpServer: 'smtp.example.com',
  smtpPort: '465',
  fromEmail: 'noreply@example.com',
  systemMessage: true,
  dataChangeNotify: true,
  auditReminder: true
})

// 备份设置
const backupForm = reactive({
  autoBackup: true,
  backupTime: '02:00',
  retentionDays: 30
})

// 备份历史
const backupHistory = ref([
  { name: 'backup_20260508_020000.sql', size: '156MB', time: '2026-05-08 02:00:00', type: '自动' },
  { name: 'backup_20260507_020000.sql', size: '154MB', time: '2026-05-07 02:00:00', type: '自动' },
  { name: 'backup_manual_20260506.sql', size: '153MB', time: '2026-05-06 15:30:00', type: '手动' },
  { name: 'backup_20260506_020000.sql', size: '153MB', time: '2026-05-06 02:00:00', type: '自动' }
])

// 功能模块列表
const modules = [
  '用户管理', '数据管理', '权限控制', '日志管理',
  '系统监控', '消息通知', '数据备份', '报表统计'
]

// 保存基本设置
const handleSaveBasic = () => {
  ElMessage.success('基本设置保存成功')
}

const resetBasic = () => {
  basicForm.systemName = '政务数据管理后台'
  basicForm.language = 'zh-CN'
  basicForm.timezone = 'UTC+8'
  basicForm.announcement = ''
  ElMessage.info('已重置为默认值')
}

// 保存安全设置
const handleSaveSecurity = () => {
  ElMessage.success('安全设置保存成功')
}

// 保存通知设置
const handleSaveNotification = () => {
  ElMessage.success('通知设置保存成功')
}

// 测试邮件
const handleTestEmail = () => {
  ElMessage.info('正在发送测试邮件...')
  setTimeout(() => {
    ElMessage.success('测试邮件发送成功')
  }, 1500)
}

// 保存备份设置
const handleSaveBackup = () => {
  ElMessage.success('备份设置保存成功')
}

// 手动备份
const handleManualBackup = () => {
  ElMessage.info('正在备份数据...')
  setTimeout(() => {
    const now = new Date()
    const timeStr = now.toISOString().replace(/[-:T]/g, '').substring(0, 14)
    backupHistory.value.unshift({
      name: `backup_manual_${timeStr}.sql`,
      size: '156MB',
      time: now.toLocaleString(),
      type: '手动'
    })
    ElMessage.success('备份完成')
  }, 2000)
}

// 数据恢复
const handleRestore = () => {
  ElMessage.warning('数据恢复功能需要管理员权限，请联系系统管理员')
}

// 下载备份
const handleDownloadBackup = (row) => {
  ElMessage.info(`正在下载备份文件：${row.name}`)
}

// 从备份恢复
const handleRestoreFromBackup = (row) => {
  ElMessage.warning(`从备份 ${row.name} 恢复将覆盖当前数据，请谨慎操作`)
}

// 删除备份
const handleDeleteBackup = (row) => {
  const index = backupHistory.value.findIndex(item => item.name === row.name)
  if (index > -1) {
    backupHistory.value.splice(index, 1)
    ElMessage.success('备份文件已删除')
  }
}

onMounted(() => {
  // 初始化
})
</script>

<style scoped>
.settings {
  /* 页面样式由全局样式提供 */
}
</style>
