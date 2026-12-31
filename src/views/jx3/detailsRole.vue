<template>
  <div v-if="visible" class="modal-overlay" @click.self="onClose">
    <div class="modal-box">
      <div class="modal-title">角色详情 - {{ row?.roleName }}</div>
      <div class="modal-body">
        <div class="info-row" v-if="row">
          <span>账号：{{ row.userName }}</span>
          <span>门派：{{ row.sectName }}</span>
          <span>区服：{{ row.serverName }}</span>
        </div>

        <div class="group">
          <div class="group-title">小攻防</div>
          <div class="group-row">
            <div class="field">
              <label>周二</label>
              <el-select v-model="row.smallAttackTue" :class="selectClass(row.smallAttackTue)" placeholder="请选择" style="flex: 1">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
            <div class="field">
              <label>周四</label>
              <el-select v-model="row.smallAttackThu" :class="selectClass(row.smallAttackThu)" placeholder="请选择" style="flex: 1">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
          </div>
        </div>

        <div class="group">
          <div class="group-title">大攻防</div>
          <div class="group-row">
            <div class="field">
              <label>周六</label>
              <el-select v-model="row.bigAttackSat" :class="selectClass(row.bigAttackSat)" placeholder="请选择" style="flex: 1">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
            <div class="field">
              <label>周日</label>
              <el-select v-model="row.bigAttackSun" :class="selectClass(row.bigAttackSun)" placeholder="请选择" style="flex: 1">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <el-button type="primary" @click="onClose">关闭</el-button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
defineProps<{
  visible: boolean;
  row: any;
}>();
const emit = defineEmits<{ (e: 'close'): void }>();
const options = [
  { value: '0', label: '未完成' },
  { value: '1', label: '已完成' },
];
// 值为 '0' 未完成红色、'1' 已完成绿色，与主表格保持一致
const selectClass = (val: string) => (val === '0' ? 'select-undone' : val === '1' ? 'select-done' : '');
const onClose = () => emit('close');
</script>
<style scoped>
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
  width: 680px;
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
.info-row {
  display: flex;
  gap: 20px;
  margin-bottom: 16px;
  color: #606266;
  font-size: 14px;
}
.group {
  margin-top: 8px;
  padding: 12px 14px;
  background: #f7f8fa;
  border-radius: 8px;
}
.group-title {
  font-weight: 600;
  margin-bottom: 10px;
  color: #303133;
}
.group-row {
  display: flex;
  gap: 16px;
}
.field {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}
.field label {
  width: 40px;
  color: #606266;
}
/* 选择框颜色：未完成红、已完成绿（穿透 element-plus 内部样式） */
.select-undone :deep(.el-select__wrapper) {
  border-color: #f56c6c !important;
  box-shadow: 0 0 0 1px #f56c6c inset !important;
}
.select-undone :deep(.el-select__selected-item),
.select-undone :deep(.el-select__placeholder),
.select-undone :deep(.el-select__caret) {
  color: #f56c6c;
}
.select-done :deep(.el-select__wrapper) {
  border-color: #67c23a !important;
  box-shadow: 0 0 0 1px #67c23a inset !important;
}
.select-done :deep(.el-select__selected-item),
.select-done :deep(.el-select__placeholder),
.select-done :deep(.el-select__caret) {
  color: #67c23a;
}
</style>