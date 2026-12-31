<template>
  <div class="content">
    <div class="toolbar">
      <el-button type="primary" @click="openConfig">秘境配置</el-button>
      <el-button type="primary" @click="addRole">角色新增</el-button>
      <el-button type="primary" @click="dzAll">大战重置</el-button>
      <el-button type="primary" @click="psAll">跑商重置</el-button>
      <el-button type="primary" @click="gfAll">攻防重置</el-button>
      <el-button type="primary" @click="resetAll">全部重置</el-button>
      <div style="margin-left: 10px;margin-top: 10px;"><el-text type="Default">假如未正常重置，请手动重置！假如未正常重置，请手动重置！假如未正常重置，请手动重置！假如未正常重置，请手动重置！</el-text></div>
    </div>
    <el-table :data="tableData" style="width: 100%" border>
      <el-table-column type="index" label="序号" width="70" align="center" />
      <el-table-column prop="userName" label="账号"   align="center" />
      <el-table-column prop="roleName" label="角色"   align="center" >
        <template #default="scope">
          <el-text class="mx-1" type="primary" @click="details(scope.row)">{{ scope.row.roleName }}</el-text>
        </template>
      </el-table-column>
      <el-table-column prop="serverName" label="区服"   align="center" />
      <el-table-column prop="sectName" label="门派"   align="center" />
      <el-table-column prop="dazhan" :label="colLabels.dazhan" align="center">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-select :class="selectClass(scope.row.dazhan)" v-model="scope.row.dazhan" placeholder="请选择">
              <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="paoshang" :label="colLabels.paoshang" align="center">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-select :class="selectClass(scope.row.paoshang)" v-model="scope.row.paoshang" placeholder="请选择">
              <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </template>
      </el-table-column>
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
            <el-select :class="selectClass(scope.row.hero)" v-model="scope.row.hero" placeholder="请选择">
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
            <el-form-item label="大战">
              <el-input v-model="form.dazhan" placeholder="请输入大战" />
            </el-form-item>
            <el-form-item label="跑商">
              <el-input v-model="form.paoshang" placeholder="请输入跑商" />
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
    <DetailsRole :visible="detailVisible" :row="detailRow" @close="detailVisible = false" />
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, watch, computed, onMounted, onUnmounted } from 'vue';
import { ElMessage } from 'element-plus';
import DetailsRole from './detailsRole.vue';
// 列名配置（弹窗可修改，实时生效并本地持久化）

const COL_LABEL_KEY = 'jx3_col_labels';
const defaultLabels = {
  ordinary: '普通',
  hero: '英雄',
  secretRealm1: 'secretRealm1',
  secretRealm2: 'secretRealm2',
  secretRealm3: 'secretRealm3',
  dazhan: '大战',
  paoshang: '跑商',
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
type StatsKey = 'ordinary' | 'hero' | 'secretRealm1' | 'secretRealm2' | 'secretRealm3' | 'dazhan' | 'paoshang'
const statFields: Array<{ key: StatsKey }> =[
  { key: 'ordinary' },
  { key: 'hero' },
  { key: 'secretRealm1' },
  { key: 'secretRealm2' },
  { key: 'secretRealm3' },
  { key: 'dazhan' },
  { key: 'paoshang' },
];
const stats = computed(() => {
  const count = (key: string) => tableData.value.filter((r: any) => r[key] !== '1').length;
  return {
    ordinary: count('ordinary'),
    hero: count('hero'),
    secretRealm1: count('secretRealm1'),
    secretRealm2: count('secretRealm2'),
    secretRealm3: count('secretRealm3'),
    dazhan: count('dazhan'),
    paoshang: count('paoshang'),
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

// 角色详情
const detailVisible = ref(false);
const detailRow = ref<any>(null);
const details = (row: any) => {
  detailRow.value = row;
  detailVisible.value = true;
};
// 所有状态字段默认值：主表格(普通/英雄/周常/大战/跑商) + 详情(小攻防/大攻防)，缺省补全避免旧数据报错
const statusDefaults = {
  ordinary: '0', hero: '0', secretRealm1: '0', secretRealm2: '0', secretRealm3: '0',
  dazhan: '0', paoshang: '0',
  smallAttackTue: '0', smallAttackThu: '0', bigAttackSat: '0', bigAttackSun: '0',
};

const loadTableData = () => {
  try {
    const s = localStorage.getItem(TABLE_DATA_KEY);
    if (s) {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) return arr.map((r: any) => ({ ...statusDefaults, ...r }));
    }
  } catch { /* ignore */ }
  return defaultTableData.map((r: any) => ({ ...statusDefaults, ...r }));
};
const tableData = ref(loadTableData());
// 任意修改（新增/删除/改状态/改账号）自动写入本地
watch(tableData, (v) => localStorage.setItem(TABLE_DATA_KEY, JSON.stringify(v)), { deep: true });

// ===== 定时自动重置 =====
// 跑商/大战：每日凌晨 3 点；周常：每周五早 7 点；25普通/25英雄：每周一早 7 点
const RESET_TS_KEY = 'jx3_reset_timestamps';
// 计算 lastTime 之后下一个「每天 hour 点整」的时间戳
const nextDailyAt = (last: number, hour: number) => {
  const d = new Date(last);
  d.setHours(hour, 0, 0, 0);
  if (d.getTime() <= last) d.setDate(d.getDate() + 1);
  return d.getTime();
};
// 计算 lastTime 之后下一个「星期 weekday(0=周日..6=周六) hour 点整」的时间戳
const nextWeeklyAt = (last: number, weekday: number, hour: number) => {
  const d = new Date(last);
  d.setHours(hour, 0, 0, 0);
  const diff = (weekday - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff);
  if (d.getTime() <= last) d.setDate(d.getDate() + 7);
  return d.getTime();
};
const defaultResetTs = () => {
  const now = Date.now();
  return {
    daily3: nextDailyAt(now, 3),   // 下次「每日凌晨 3 点」
    fri7: nextWeeklyAt(now, 5, 7), // 下次「周五早 7 点」(getDay: 5=周五)
    mon7: nextWeeklyAt(now, 1, 7), // 下次「周一早 7 点」(getDay: 1=周一)
  };
};
const loadResetTs = () => {
  try {
    const s = localStorage.getItem(RESET_TS_KEY);
    if (s) return { ...defaultResetTs(), ...JSON.parse(s) };
  } catch { /* ignore */ }
  return defaultResetTs();
};
const resetTs = ref(loadResetTs());
watch(resetTs, (v) => localStorage.setItem(RESET_TS_KEY, JSON.stringify(v)), { deep: true });

const applyAutoReset = () => {
  const now = Date.now();
  const ts = resetTs.value;
  const msg: string[] = [];
  // 跑商 / 大战 —— 每日凌晨 3 点
  if (now >= ts.daily3) {
    tableData.value.forEach((r: any) => { r.dazhan = '0'; r.paoshang = '0'; });
    ts.daily3 = nextDailyAt(now, 3);
    msg.push('跑商/大战');
  }
  // 周常 —— 每周五早 7 点
  if (now >= ts.fri7) {
    tableData.value.forEach((r: any) => { r.secretRealm1 = '0'; r.secretRealm2 = '0'; r.secretRealm3 = '0'; });
    ts.fri7 = nextWeeklyAt(now, 5, 7);
    msg.push('周常');
  }
  // 25普通 / 25英雄 / 大小攻防 —— 每周一早 7 点
  if (now >= ts.mon7) {
    tableData.value.forEach((r: any) => {
      r.ordinary = '0';
      r.hero = '0';
      r.smallAttackTue = '0';
      r.smallAttackThu = '0';
      r.bigAttackSat = '0';
      r.bigAttackSun = '0';
    });
    ts.mon7 = nextWeeklyAt(now, 1, 7);
    msg.push('25普通/25英雄/大小攻防');
  }
  if (msg.length) ElMessage.success(`已到达重置时间，${msg.join('、')} 已自动重置为未完成`);
};

let resetTimer: ReturnType<typeof setInterval> | null = null;
onMounted(() => {
  applyAutoReset(); // 打开应用时先检查一次（离线几天后再打开也能补重置）
  // 应用保持打开时，每分钟检查一次是否跨过重置点
  resetTimer = setInterval(applyAutoReset, 60 * 1000);
});
onUnmounted(() => {
  if (resetTimer) clearInterval(resetTimer);
});

// 角色新增
const sectOptions = ['纯阳', '少林', '万花', '天策', '七秀', '藏剑', '五毒', '唐门', '明教', '丐帮', '苍云', '长歌', '霸刀', '蓬莱', '凌雪', '衍天', '药宗', '万灵','刀宗','段氏'];
const roleDialogVisible = ref(false);
const editingRow = ref<any>(null); // null=新增模式，否则为修改模式
const roleForm = reactive({ roleName: '', userName: '', sectName: '', serverName: '' });
const addRole = () => {
  editingRow.value = null; // 新增模式
  roleForm.roleName = '';
  roleForm.userName = '';
  roleForm.sectName = '';
  roleForm.serverName = '';
  roleDialogVisible.value = true;
};
const editRole = (row: any) => {
  editingRow.value = row;
  roleForm.roleName = row.roleName;
  roleForm.userName = row.userName || '';
  roleForm.sectName = row.sectName || '';
  roleForm.serverName = row.serverName || '';
  roleDialogVisible.value = true;
};
const saveRole = () => {
  if (!roleForm.roleName.trim()) {
    ElMessage.warning('请填写角色名称');
    return;
  }
  const payload = {
    roleName: roleForm.roleName.trim(),
    userName: roleForm.userName || '',
    sectName: roleForm.sectName || '',
    serverName: roleForm.serverName || '',
  };
  if (editingRow.value) {
    // 修改模式：原地更新该行
    Object.assign(editingRow.value, payload);
    ElMessage.success('修改成功');
  } else {
    // 新增模式：追加新行
    tableData.value.push({
      ...statusDefaults,
      ...payload,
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

// 大战重置：仅重置大战列
const dzAll = async () => {
  const ok = await showConfirm('确定将所有角色的「大战」重置为「未完成」吗？');
  if (!ok) return;
  tableData.value.forEach((row: any) => { row.dazhan = '0'; });
  ElMessage.success('大战已重置');
};
// 跑商重置：仅重置跑商列
const psAll = async () => {
  const ok = await showConfirm('确定将所有角色的「跑商」重置为「未完成」吗？');
  if (!ok) return;
  tableData.value.forEach((row: any) => { row.paoshang = '0'; });
  ElMessage.success('跑商已重置');
};
// 攻防重置：重置详情里的小攻防（周二/周四）、大攻防（周六/周日）
const gfAll = async () => {
  const ok = await showConfirm('确定将所有角色的「大小攻防」重置为「未完成」吗？');
  if (!ok) return;
  tableData.value.forEach((row: any) => {
    row.smallAttackTue = '0';
    row.smallAttackThu = '0';
    row.bigAttackSat = '0';
    row.bigAttackSun = '0';
  });
  ElMessage.success('大小攻防已重置');
};

// 全部重置：所有选择框（含详情里的小攻防/大攻防）重置为 0（未完成）
const resetAll = async () => {
  const ok = await showConfirm('确定将所有角色的秘境及攻防状态重置为「未完成」吗？');
  if (!ok) return;
  // 重置所有状态字段（主表格 + 详情攻防），统一置为未完成
  tableData.value.forEach((row: any) => {
    Object.keys(statusDefaults).forEach((k) => { row[k] = '0'; });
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
/* 角色名悬浮变红 */
.mx-1 {
  cursor: pointer;
  transition: color 0.2s;
}
.mx-1:hover {
  color: #f56c6c !important;
}
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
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