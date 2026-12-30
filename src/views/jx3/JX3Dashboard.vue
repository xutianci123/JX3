<template>
  <div class="content">
    <div class="toolbar">
      <el-button type="primary" @click="openConfig">秘境配置</el-button>
      <el-button type="primary" @click="addRole">角色新增</el-button>
      <el-button type="primary" @click="resetAll">全部重置</el-button>
    </div>
    <el-table :data="tableData" style="width: 100%" border>
      <el-table-column type="index" label="序号" width="70" align="center" />
      <el-table-column prop="userName" label="账号"   align="center" />
      <el-table-column prop="roleName" label="角色"   align="center" />
      <el-table-column prop="serverName" label="区服"   align="center" />
      <el-table-column prop="sectName" label="门派"   align="center" />
      <el-table-column prop="score" label="装分" align="center" width="100" />
      <el-table-column :label="colLabels.ordinary"   align="center">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-select :class="selectClass(scope.row.ordinary)" v-model="scope.row.ordinary" placeholder="请选择">
              <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="hero" :label="colLabels.hero"   align="center" >
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-select :class="selectClass(scope.row.hero)" v-model="scope.row.hero" placeholder="请选择" :disabled="Number(scope.row.score) < 20000">
              <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="周常" align="center">
        <el-table-column prop="secretRealm1" :label="colLabels.secretRealm1" align="center"   >
          <template #default="scope">
            <div style="display: flex; align-items: center">
              <el-select :class="selectClass(scope.row.secretRealm1)" v-model="scope.row.secretRealm1" placeholder="请选择">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="secretRealm2" :label="colLabels.secretRealm2" align="center"   >
          <template #default="scope">
            <div style="display: flex; align-items: center">
              <el-select :class="selectClass(scope.row.secretRealm2)" v-model="scope.row.secretRealm2" placeholder="请选择">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="secretRealm3" :label="colLabels.secretRealm3" align="center"   >
          <template #default="scope">
            <div style="display: flex; align-items: center">
              <el-select :class="selectClass(scope.row.secretRealm3)" v-model="scope.row.secretRealm3" placeholder="请选择">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="操作" width="100" align="center" fixed="right">
        <template #default="scope">
          <el-button size="small" type="primary" link @click="editRole(scope.row)">修改</el-button>
          <el-button size="small" type="danger" link @click="deleteRow(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 统计卡片 -->
    <div class="stats">
      <div class="stat-card" v-for="s in statFields" :key="s.key">
        <span class="stat-label">{{ colLabels[s.key] }}未打</span>
        <b class="stat-num">{{ stats[s.key] }}</b>
      </div>
    </div>

    <!-- 秘境列名配置弹窗（div 重写，不锁定背景滚动） -->
    <div v-if="dialogVisible" class="modal-overlay" @click.self="dialogVisible = false">
      <div class="modal-box" style="width: 420px">
        <div class="modal-title">秘境配置</div>
        <div class="modal-body">
          <el-form label-width="100px">
            <el-form-item label="普通">
              <el-input v-model="form.ordinary" placeholder="请输入普通" />
            </el-form-item>
            <el-form-item label="英雄">
              <el-input v-model="form.hero" placeholder="请输入英雄" />
            </el-form-item>
            <el-form-item label="周常一">
              <el-input v-model="form.secretRealm1" placeholder="请输入周常一" />
            </el-form-item>
            <el-form-item label="周常二">
              <el-input v-model="form.secretRealm2" placeholder="请输入周常二" />
            </el-form-item>
            <el-form-item label="周常三">
              <el-input v-model="form.secretRealm3" placeholder="请输入周常三" />
            </el-form-item>
          </el-form>
        </div>
        <div class="modal-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveConfig">保存</el-button>
        </div>
      </div>
    </div>

    <!-- 角色新增 / 修改弹窗（div 重写，不锁定背景滚动） -->
    <div v-if="roleDialogVisible" class="modal-overlay" @click.self="roleDialogVisible = false">
      <div class="modal-box" style="width: 600px">
        <div class="modal-title">{{ editingRow ? '修改角色' : '角色新增' }}</div>
        <div class="modal-body">
          <el-form label-width="90px">
            <el-form-item label="账号">
              <el-input v-model="roleForm.userName" placeholder="请输入账号" />
            </el-form-item>
            <el-form-item label="名称">
              <el-input v-model="roleForm.roleName" placeholder="请输入名称" />
            </el-form-item>
            <el-form-item label="区服">
              <el-input v-model="roleForm.serverName" placeholder="请输入区服" />
            </el-form-item>
            <el-form-item label="装分">
              <el-input-number v-model="roleForm.score" :min="0" :step="100" controls-position="right" style="width: 100%" />
            </el-form-item>
            <el-form-item label="门派">
              <el-select v-model="roleForm.sectName" placeholder="请选择门派" filterable style="width: 100%">
                <el-option v-for="item in sectOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-form>
        </div>
        <div class="modal-footer">
          <el-button @click="roleDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveRole">确定</el-button>
        </div>
      </div>
    </div>

    <!-- 确认弹窗（div 重写，替代 ElMessageBox） -->
    <div v-if="confirmVisible" class="modal-overlay" @click.self="confirmCancel">
      <div class="modal-box" style="width: 380px">
        <div class="modal-title">提示</div>
        <div class="modal-body" style="text-align: center; padding: 26px 20px; font-size: 15px">{{ confirmMessage }}</div>
        <div class="modal-footer">
          <el-button @click="confirmCancel">取消</el-button>
          <el-button type="primary" @click="confirmOk">确定</el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue';
import { ElMessage } from 'element-plus';

// 列名配置（弹窗可修改，实时生效并本地持久化）

const COL_LABEL_KEY = 'jx3_col_labels';
const defaultLabels = {
  ordinary: '普通',
  hero: '英雄',
  secretRealm1: 'secretRealm1',
  secretRealm2: 'secretRealm2',
  secretRealm3: 'secretRealm3',
};
const loadLabels = () => {
  try {
    const s = localStorage.getItem(COL_LABEL_KEY);
    if (s) return { ...defaultLabels, ...JSON.parse(s) };
  } catch { /* ignore */ }
  return { ...defaultLabels };
};
const colLabels = reactive(loadLabels());

const dialogVisible = ref(false);
const form = reactive({ ...defaultLabels });

const openConfig = () => {
  Object.assign(form, colLabels); // 打开时用当前值回填，避免取消也污染
  dialogVisible.value = true;
};
const saveConfig = () => {
  Object.assign(colLabels, form);
  dialogVisible.value = false;
};

watch(colLabels, (v) => localStorage.setItem(COL_LABEL_KEY, JSON.stringify(v)), { deep: true });

// 根据选中值返回样式类：未完成红色、已完成绿色
const selectClass = (val: string) => val === '0' ? 'select-undone' : val === '1' ? 'select-done' : '';

// 统计各秘境未打个数（值不为 '1' 即未完成/未打）
type StatsKey =  'ordinary' | 'hero' | 'secretRealm1' | 'secretRealm2' | 'secretRealm3'
const statFields: Array<{ key: StatsKey }> =[
  { key: 'ordinary' },
  { key: 'hero' },
  { key: 'secretRealm1' },
  { key: 'secretRealm2' },
  { key: 'secretRealm3' },
  // { key: 'userName' },
];
const stats = computed(() => {
  const count = (key: string) => tableData.value.filter((r: any) => r[key] !== '1').length;
  return {
    ordinary: count('ordinary'),
    hero: count('hero'),
    secretRealm1: count('secretRealm1'),
    secretRealm2: count('secretRealm2'),
    secretRealm3: count('secretRealm3'),
  };
});

const options = [
  {
    value: '0',
    label: '未完成',
  },
  {
    value: '1',
    label: '已完成',
  },
];

// 角色数据本地持久化（部署后同一浏览器刷新不丢）
const TABLE_DATA_KEY = 'jx3_table_data';
const defaultTableData = [
  {
    roleName: '苗疆曲半夏',
    userName: 'yyds998520',
    serverName: '绝代',
    sectName: '五毒',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '黎酥酥',
    userName: 'yyds998520',
    serverName: '绝代',
    sectName: '天策',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '半夏呀',
    userName: 'yyds998520',
    serverName: '九天',
    sectName: '天策',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '半夏啊',
    userName: 'yyds998520',
    serverName: '九天',
    sectName: '五毒',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '大盆栽花花',
    userName: 'yyds998520',
    serverName: '九天',
    sectName: '万花',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '皈依秀姑娘',
    userName: '17353764216',
    serverName: '绝代',
    sectName: '七秀',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '少微赴月',
    userName: '17353764216',
    serverName: '绝代',
    sectName: '衍天',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '靓晶晶',
    userName: '17353764216',
    serverName: '绝代',
    sectName: '明教',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '软糯叽萝',
    userName: 'apx1674',
    serverName: '双梦',
    sectName: '藏剑',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '奶半夏',
    userName: 'missxu1674',
    serverName: '绝代',
    sectName: '五毒',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '小轻黎',
    userName: 'missxu1674',
    serverName: '绝代',
    sectName: '段氏',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
  {
    roleName: '爱丽丝酱',
    userName: 'les417',
    serverName: '双梦',
    sectName: '七秀',
    ordinary: '0',
    hero: '0',
    secretRealm1: '0',
    secretRealm2: '0',
    secretRealm3: '0',
  },
];
const loadTableData = () => {
  try {
    const s = localStorage.getItem(TABLE_DATA_KEY);
    if (s) {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) return arr;
    }
  } catch { /* ignore */ }
  return defaultTableData.map((r) => ({ ...r }));
};
const tableData = ref(loadTableData());
// 任意修改（新增/删除/改状态/改账号）自动写入本地
watch(tableData, (v) => localStorage.setItem(TABLE_DATA_KEY, JSON.stringify(v)), { deep: true });

// 角色新增
const sectOptions = ['纯阳', '少林', '万花', '天策', '七秀', '藏剑', '五毒', '唐门', '明教', '丐帮', '苍云', '长歌', '霸刀', '蓬莱', '凌雪', '衍天', '药宗', '万灵','刀宗','段氏'];
const roleDialogVisible = ref(false);
const editingRow = ref<any>(null); // null=新增模式，否则为修改模式
const roleForm = reactive({ roleName: '', userName: '', sectName: '', serverName: '', score: 0 });
const addRole = () => {
  roleForm.roleName = '';
  roleForm.userName = '';
  roleForm.sectName = '';
  roleForm.serverName = '';
  roleForm.score = 0;
  roleDialogVisible.value = true;
};
const editRole = (row: any) => {
  editingRow.value = row;
  roleForm.roleName = row.roleName;
  roleForm.userName = row.userName || '';
  roleForm.sectName = row.sectName || '';
  roleForm.serverName = row.serverName || '';
  roleForm.score = Number(row.score) || 0;
  roleDialogVisible.value = true;
};
const saveRole = () => {
  if (!roleForm.roleName.trim()) {
    ElMessage.warning('请填写角色名称');
    return;
  }
  const score = Number(roleForm.score) || 0;
  const payload = {
    roleName: roleForm.roleName.trim(),
    userName: roleForm.userName || '',
    sectName: roleForm.sectName || '',
    serverName: roleForm.serverName || '',
    score,
  };
  if (editingRow.value) {
    // 修改模式：原地更新该行
    Object.assign(editingRow.value, payload);
    ElMessage.success('修改成功');
  } else {
    // 新增模式：追加新行
    tableData.value.push({
      ...payload,
      ordinary: '0',
      hero: '0',
      secretRealm1: '0',
      secretRealm2: '0',
      secretRealm3: '0',
    });
    ElMessage.success('新增成功');
  }
  roleDialogVisible.value = false;
};

// 自定义确认弹窗（替代 ElMessageBox.confirm，不锁定 body 滚动，避免页面跳动/右侧白边）
const confirmVisible = ref(false);
const confirmMessage = ref('');
let confirmResolver: ((ok: boolean) => void) | null = null;
const showConfirm = (msg: string) => {
  confirmMessage.value = msg;
  confirmVisible.value = true;
  return new Promise<boolean>((resolve) => { confirmResolver = resolve; });
};
const confirmOk = () => {
  confirmVisible.value = false;
  confirmResolver?.(true);
  confirmResolver = null;
};
const confirmCancel = () => {
  confirmVisible.value = false;
  confirmResolver?.(false);
  confirmResolver = null;
};

// 删除行
const deleteRow = async (row: any) => {
  const ok = await showConfirm(`确定删除角色「${row.roleName}」吗？`);
  if (!ok) return;
  const idx = tableData.value.indexOf(row);
  if (idx > -1) tableData.value.splice(idx, 1);
  ElMessage.success('删除成功');
};

// 全部重置：所有选择框重置为 0（未完成）
const resetAll = async () => {
  const ok = await showConfirm('确定将所有角色的秘境状态重置为「未完成」吗？');
  if (!ok) return;
  tableData.value.forEach((row: any) => {
    row.ordinary = '0';
    row.hero = '0';
    row.secretRealm1 = '0';
    row.secretRealm2 = '0';
    row.secretRealm3 = '0';
  });
  ElMessage.success('已全部重置');
};
</script>
<style scoped>
.content {
  position: relative;
  max-width: 100%;
  height: calc(100vh - 80px);
  padding: 40px 40px 40px 40px;
}
/* 背景底图层：透明度 0.5，不影响上方文字内容 */
.content::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('../../assets/bgJx3.jpg') no-repeat center center / cover;
  opacity: 0.8;
  z-index: 0;
}
/* 内容层抬到背景之上 */
.content > * {
  position: relative;
  z-index: 1;
}
.toolbar {
  margin-bottom: 12px;
  margin-top: 60px;
}
.stats {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
  margin-top: 16px;
}
.stat-card {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(228, 231, 237, 0.8);
  border-radius: 8px;
  padding: 18px 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s;
  backdrop-filter: blur(2px);
}
.stat-card:hover {
  transform: translateY(-2px);
}
.stat-label {
  display: block;
  font-size: 14px;
  color: #000;
  margin-bottom: 8px;
}
.stat-num {
  font-size: 30px;
  font-weight: 700;
  color: #f56c6c;
}
@media (max-width: 900px) {
  .stats { grid-template-columns: repeat(2, 1fr); }
}
/* 表格整体透明，透出背景图 */
:deep(.el-table) {
  color: #000;
  background-color: rgba(255, 255, 255, 0.15) !important;
  backdrop-filter: blur(2px);
}
:deep(.el-table::before) {
  background-color: transparent !important;
}
:deep(.el-table th.el-table__cell) {
  color: #000;
  background-color: rgba(250, 250, 250, 0.1) !important;
}
:deep(.el-table tr),
:deep(.el-table td.el-table__cell) {
  background-color: transparent !important;
}
:deep(.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell) {
  background-color: rgba(245, 247, 250, 0.7) !important;
}
/* 未完成：红色 */
.select-undone :deep(.el-select__wrapper) {
  border-color: #f56c6c;
  box-shadow: 0 0 0 1px #f56c6c inset;
}
.select-undone :deep(.el-select__selected-item),
.select-undone :deep(.el-select__placeholder),
.select-undone :deep(.el-select__caret) {
  color: #f56c6c;
}
/* 已完成：绿色 */
.select-done :deep(.el-select__wrapper) {
  border-color: #67c23a;
  box-shadow: 0 0 0 1px #67c23a inset;
}
.select-done :deep(.el-select__selected-item),
.select-done :deep(.el-select__placeholder),
.select-done :deep(.el-select__caret) {
  color: #67c23a;
}
/* 自定义弹窗（div 重写，不锁定背景滚动 → 无跳动、无白边） */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}
.modal-box {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  animation: modal-fade 0.18s ease;
}
.modal-title {
  padding: 14px 20px;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid #ebeef5;
}
.modal-body {
  padding: 20px;
}
.modal-footer {
  padding: 12px 20px;
  text-align: right;
  border-top: 1px solid #ebeef5;
}
@keyframes modal-fade {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>