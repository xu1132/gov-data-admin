<template>
  <div class="data-management">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :inline="true" :model="searchForm" @submit.prevent="handleSearch">
        <el-form-item label="数据名称">
          <el-input v-model="searchForm.name" placeholder="请输入数据名称" clearable />
        </el-form-item>
        <el-form-item label="数据类型">
          <el-select v-model="searchForm.type" placeholder="请选择" clearable>
            <el-option label="人口数据" value="人口数据" />
            <el-option label="经济数据" value="经济数据" />
            <el-option label="教育数据" value="教育数据" />
            <el-option label="医疗数据" value="医疗数据" />
            <el-option label="交通数据" value="交通数据" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="已审核" value="1" />
            <el-option label="待审核" value="0" />
            <el-option label="已驳回" value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon> 搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon> 重置
          </el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作栏 -->
    <div class="table-toolbar">
      <div>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon> 新增数据
        </el-button>
        <el-button type="warning" @click="handleImport">
          <el-icon><Upload /></el-icon> 导入数据
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon> 导出数据
        </el-button>
      </div>
    </div>

    <!-- 表格 -->
    <div class="page-card">
      <el-table
        v-loading="loading"
        :data="tableData"
        :header-cell-style="{ background: '#fafafa', color: '#333', fontWeight: '600' }"
        stripe
      >
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column prop="name" label="数据名称" min-width="150" />
        <el-table-column prop="type" label="数据类型" width="120">
          <template #default="{ row }">
            <el-tag>{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="source" label="数据来源" min-width="120" />
        <el-table-column prop="records" label="记录数" width="100" align="center" />
        <el-table-column prop="size" label="文件大小" width="100" align="center" />
        <el-table-column prop="status" label="审核状态" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="success" link @click="handleAudit(row)" v-if="row.status === 0">审核</el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 新增/查看对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form
        v-if="!isView"
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="数据名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入数据名称" />
        </el-form-item>
        <el-form-item label="数据类型" prop="type">
          <el-select v-model="formData.type" placeholder="请选择类型" style="width: 100%">
            <el-option label="人口数据" value="人口数据" />
            <el-option label="经济数据" value="经济数据" />
            <el-option label="教育数据" value="教育数据" />
            <el-option label="医疗数据" value="医疗数据" />
            <el-option label="交通数据" value="交通数据" />
          </el-select>
        </el-form-item>
        <el-form-item label="数据来源" prop="source">
          <el-input v-model="formData.source" placeholder="请输入数据来源" />
        </el-form-item>
        <el-form-item label="数据描述" prop="description">
          <el-input
            v-model="formData.description"
            type="textarea"
            :rows="3"
            placeholder="请输入数据描述"
          />
        </el-form-item>
      </el-form>
      
      <!-- 查看详情 -->
      <el-descriptions v-else :column="2" border>
        <el-descriptions-item label="数据名称">{{ viewData.name }}</el-descriptions-item>
        <el-descriptions-item label="数据类型">{{ viewData.type }}</el-descriptions-item>
        <el-descriptions-item label="数据来源">{{ viewData.source }}</el-descriptions-item>
        <el-descriptions-item label="记录数">{{ viewData.records }} 条</el-descriptions-item>
        <el-descriptions-item label="文件大小">{{ viewData.size }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag :type="getStatusTagType(viewData.status)">
            {{ getStatusText(viewData.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ viewData.createTime }}</el-descriptions-item>
        <el-descriptions-item label="数据描述" :span="2">{{ viewData.description }}</el-descriptions-item>
      </el-descriptions>
      
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button v-if="!isView" type="primary" @click="handleSubmit">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  name: '',
  type: '',
  status: ''
})

// 表格数据
const loading = ref(false)
const tableData = ref([])

// 分页配置
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 对话框
const dialogVisible = ref(false)
const dialogTitle = ref('新增数据')
const isView = ref(false)
const formRef = ref(null)

const formData = reactive({
  name: '',
  type: '',
  source: '',
  description: ''
})

const formRules = {
  name: [{ required: true, message: '请输入数据名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择数据类型', trigger: 'change' }],
  source: [{ required: true, message: '请输入数据来源', trigger: 'blur' }]
}

// 查看详情数据
const viewData = reactive({})

// Mock 数据
const mockData = [
  { id: 1, name: '2026年人口统计报表', type: '人口数据', source: '公安局', records: 12580, size: '2.3MB', status: 1, description: '包含全市人口基本信息统计数据', createTime: '2026-05-01 09:00:00' },
  { id: 2, name: '一季度经济运行分析', type: '经济数据', source: '统计局', records: 8560, size: '1.8MB', status: 1, description: '第一季度经济运行情况分析', createTime: '2026-04-15 10:30:00' },
  { id: 3, name: '教育资源分布数据', type: '教育数据', source: '教育局', records: 3200, size: '856KB', status: 0, description: '全市学校及教育资源分布', createTime: '2026-04-10 14:20:00' },
  { id: 4, name: '医疗机构统计', type: '医疗数据', source: '卫健委', records: 1500, size: '620KB', status: 0, description: '医疗机构及床位统计', createTime: '2026-04-05 11:00:00' },
  { id: 5, name: '交通流量监测数据', type: '交通数据', source: '交通局', records: 45000, size: '5.6MB', status: 1, description: '主要路段交通流量监测', createTime: '2026-04-01 08:30:00' },
  { id: 6, name: '人口普查详细数据', type: '人口数据', source: '统计局', records: 98000, size: '12.5MB', status: 2, description: '第七次人口普查详细数据', createTime: '2026-03-20 16:45:00' },
  { id: 7, name: '企业注册信息', type: '经济数据', source: '市场监管局', records: 25600, size: '3.2MB', status: 1, description: '全市企业注册及变更信息', createTime: '2026-03-15 09:15:00' },
  { id: 8, name: '学校师资统计', type: '教育数据', source: '教育局', records: 5800, size: '1.1MB', status: 1, description: '各学校师资配备情况', createTime: '2026-03-10 13:20:00' },
  { id: 9, name: '医保结算数据', type: '医疗数据', source: '医保局', records: 78000, size: '8.9MB', status: 0, description: '医疗保险结算统计数据', createTime: '2026-03-05 10:00:00' },
  { id: 10, name: '公共交通运营数据', type: '交通数据', source: '交通局', records: 32000, size: '4.5MB', status: 1, description: '公交、地铁运营数据', createTime: '2026-03-01 08:30:00' }
]

// 加载表格数据
const loadData = () => {
  loading.value = true
  setTimeout(() => {
    let filtered = [...mockData]
    
    if (searchForm.name) {
      filtered = filtered.filter(item => item.name.includes(searchForm.name))
    }
    if (searchForm.type) {
      filtered = filtered.filter(item => item.type === searchForm.type)
    }
    if (searchForm.status !== '') {
      filtered = filtered.filter(item => item.status === Number(searchForm.status))
    }
    
    pagination.total = filtered.length
    const start = (pagination.currentPage - 1) * pagination.pageSize
    const end = start + pagination.pageSize
    tableData.value = filtered.slice(start, end)
    loading.value = false
  }, 300)
}

// 获取状态标签类型
const getStatusTagType = (status) => {
  const map = { 0: 'warning', 1: 'success', 2: 'danger' }
  return map[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const map = { 0: '待审核', 1: '已审核', 2: '已驳回' }
  return map[status] || '未知'
}

// 搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadData()
}

// 重置
const handleReset = () => {
  searchForm.name = ''
  searchForm.type = ''
  searchForm.status = ''
  handleSearch()
}

// 新增
const handleAdd = () => {
  dialogTitle.value = '新增数据'
  isView.value = false
  Object.assign(formData, { name: '', type: '', source: '', description: '' })
  dialogVisible.value = true
}

// 查看
const handleView = (row) => {
  dialogTitle.value = '数据详情'
  isView.value = true
  Object.assign(viewData, { ...row })
  dialogVisible.value = true
}

// 审核
const handleAudit = (row) => {
  ElMessageBox.confirm(`确定审核通过「${row.name}」吗？`, '审核确认', {
    confirmButtonText: '通过',
    cancelButtonText: '驳回',
    type: 'info'
  }).then(() => {
    row.status = 1
    ElMessage.success('审核通过')
    loadData()
  }).catch((action) => {
    if (action === 'cancel') {
      row.status = 2
      ElMessage.info('已驳回')
      loadData()
    }
  })
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm(`确定删除「${row.name}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = mockData.findIndex(item => item.id === row.id)
    if (index > -1) mockData.splice(index, 1)
    ElMessage.success('删除成功')
    loadData()
  }).catch(() => {})
}

// 提交表单
const handleSubmit = async () => {
  try {
    const valid = await formRef.value.validate()
    if (!valid) return
    
    const newId = mockData.length > 0 ? Math.max(...mockData.map(item => item.id)) + 1 : 1
    mockData.unshift({
      ...formData,
      id: newId,
      records: Math.floor(Math.random() * 10000),
      size: (Math.random() * 10).toFixed(1) + 'MB',
      status: 0,
      createTime: new Date().toLocaleString()
    })
    ElMessage.success('新增成功')
    dialogVisible.value = false
    loadData()
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 分页变化
const handleSizeChange = () => {
  pagination.currentPage = 1
  loadData()
}

const handleCurrentChange = () => {
  loadData()
}

// 导入
const handleImport = () => {
  ElMessage.info('导入功能开发中，后续将支持 Excel/CSV 格式数据导入')
}

// 导出
const handleExport = () => {
  ElMessage.success('导出功能开发中，后续将支持 Excel 格式导出')
}

// 初始化
onMounted(() => {
  loadData()
})
</script>
