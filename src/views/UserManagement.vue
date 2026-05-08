<template>
  <div class="user-management">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :inline="true" :model="searchForm" @submit.prevent="handleSearch">
        <el-form-item label="用户名">
          <el-input v-model="searchForm.username" placeholder="请输入用户名" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="启用" value="1" />
            <el-option label="禁用" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="部门">
          <el-select v-model="searchForm.department" placeholder="请选择" clearable>
            <el-option label="信息中心" value="信息中心" />
            <el-option label="数据中心" value="数据中心" />
            <el-option label="业务部门" value="业务部门" />
            <el-option label="管理部门" value="管理部门" />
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
          <el-icon><Plus /></el-icon> 新增用户
        </el-button>
        <el-button type="danger" :disabled="selectedIds.length === 0" @click="handleBatchDelete">
          <el-icon><Delete /></el-icon> 批量删除
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon> 导出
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
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column prop="username" label="用户名" min-width="120" />
        <el-table-column prop="realName" label="真实姓名" min-width="100" />
        <el-table-column prop="department" label="部门" min-width="120" />
        <el-table-column prop="role" label="角色" width="120">
          <template #default="{ row }">
            <el-tag :type="getRoleTagType(row.role)">{{ row.role }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              :active-value="1"
              :inactive-value="0"
              @change="handleStatusChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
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

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="80px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="真实姓名" prop="realName">
          <el-input v-model="formData.realName" placeholder="请输入真实姓名" />
        </el-form-item>
        <el-form-item label="部门" prop="department">
          <el-select v-model="formData.department" placeholder="请选择部门" style="width: 100%">
            <el-option label="信息中心" value="信息中心" />
            <el-option label="数据中心" value="数据中心" />
            <el-option label="业务部门" value="业务部门" />
            <el-option label="管理部门" value="管理部门" />
          </el-select>
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="formData.role" placeholder="请选择角色" style="width: 100%">
            <el-option label="超级管理员" value="超级管理员" />
            <el-option label="管理员" value="管理员" />
            <el-option label="普通用户" value="普通用户" />
            <el-option label="访客" value="访客" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :value="1">启用</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  username: '',
  status: '',
  department: ''
})

// 表格数据
const loading = ref(false)
const tableData = ref([])
const selectedIds = ref([])

// 分页配置
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 对话框
const dialogVisible = ref(false)
const dialogTitle = ref('新增用户')
const formRef = ref(null)
const isEdit = ref(false)
const editId = ref(null)

const formData = reactive({
  username: '',
  realName: '',
  department: '',
  role: '普通用户',
  status: 1
})

const formRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  department: [{ required: true, message: '请选择部门', trigger: 'change' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

// Mock 数据
const mockData = [
  { id: 1, username: 'admin', realName: '系统管理员', department: '信息中心', role: '超级管理员', status: 1, createTime: '2026-01-01 09:00:00' },
  { id: 2, username: 'zhangsan', realName: '张三', department: '数据中心', role: '管理员', status: 1, createTime: '2026-01-15 10:30:00' },
  { id: 3, username: 'lisi', realName: '李四', department: '业务部门', role: '普通用户', status: 1, createTime: '2026-02-01 14:20:00' },
  { id: 4, username: 'wangwu', realName: '王五', department: '管理部门', role: '普通用户', status: 0, createTime: '2026-02-10 09:15:00' },
  { id: 5, username: 'zhaoliu', realName: '赵六', department: '信息中心', role: '管理员', status: 1, createTime: '2026-03-01 11:00:00' },
  { id: 6, username: 'sunqi', realName: '孙七', department: '数据中心', role: '访客', status: 1, createTime: '2026-03-15 16:45:00' },
  { id: 7, username: 'zhouba', realName: '周八', department: '业务部门', role: '普通用户', status: 1, createTime: '2026-04-01 08:30:00' },
  { id: 8, username: 'wujiu', realName: '吴九', department: '管理部门', role: '管理员', status: 0, createTime: '2026-04-10 13:20:00' },
  { id: 9, username: 'zhengshi', realName: '郑十', department: '信息中心', role: '普通用户', status: 1, createTime: '2026-04-20 10:00:00' },
  { id: 10, username: 'chenyi', realName: '陈一', department: '数据中心', role: '访客', status: 1, createTime: '2026-05-01 09:30:00' }
]

// 加载表格数据
const loadData = () => {
  loading.value = true
  // 模拟异步请求
  setTimeout(() => {
    let filtered = [...mockData]
    
    // 搜索过滤
    if (searchForm.username) {
      filtered = filtered.filter(item => item.username.includes(searchForm.username))
    }
    if (searchForm.status !== '') {
      filtered = filtered.filter(item => item.status === Number(searchForm.status))
    }
    if (searchForm.department) {
      filtered = filtered.filter(item => item.department === searchForm.department)
    }
    
    pagination.total = filtered.length
    const start = (pagination.currentPage - 1) * pagination.pageSize
    const end = start + pagination.pageSize
    tableData.value = filtered.slice(start, end)
    loading.value = false
  }, 300)
}

// 获取角色标签类型
const getRoleTagType = (role) => {
  const map = {
    '超级管理员': 'danger',
    '管理员': 'warning',
    '普通用户': 'primary',
    '访客': 'info'
  }
  return map[role] || 'info'
}

// 搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadData()
}

// 重置
const handleReset = () => {
  searchForm.username = ''
  searchForm.status = ''
  searchForm.department = ''
  handleSearch()
}

// 新增
const handleAdd = () => {
  dialogTitle.value = '新增用户'
  isEdit.value = false
  Object.assign(formData, { username: '', realName: '', department: '', role: '普通用户', status: 1 })
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  dialogTitle.value = '编辑用户'
  isEdit.value = true
  editId.value = row.id
  Object.assign(formData, { ...row })
  dialogVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm(`确定删除用户「${row.realName}」吗？`, '提示', {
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

// 批量删除
const handleBatchDelete = () => {
  ElMessageBox.confirm(`确定删除选中的 ${selectedIds.value.length} 个用户吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    selectedIds.value.forEach(id => {
      const index = mockData.findIndex(item => item.id === id)
      if (index > -1) mockData.splice(index, 1)
    })
    ElMessage.success('批量删除成功')
    loadData()
  }).catch(() => {})
}

// 状态切换
const handleStatusChange = (row) => {
  ElMessage.success(`用户「${row.realName}」状态已${row.status === 1 ? '启用' : '禁用'}`)
}

// 提交表单
const handleSubmit = async () => {
  try {
    const valid = await formRef.value.validate()
    if (!valid) return
    
    if (isEdit.value) {
      const index = mockData.findIndex(item => item.id === editId.value)
      if (index > -1) {
        Object.assign(mockData[index], { ...formData })
      }
      ElMessage.success('编辑成功')
    } else {
      const newId = mockData.length > 0 ? Math.max(...mockData.map(item => item.id)) + 1 : 1
      mockData.push({
        ...formData,
        id: newId,
        createTime: new Date().toLocaleString()
      })
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    loadData()
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map(item => item.id)
}

// 分页变化
const handleSizeChange = () => {
  pagination.currentPage = 1
  loadData()
}

const handleCurrentChange = () => {
  loadData()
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
