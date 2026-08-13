<template>
  <LayoutPanel title="重点工位监控">
    <div class="video-grid">
      <div class="video-item" v-for="station in stations" :key="station">
        <i class="fa-solid fa-video"></i>
        <span class="station-name">{{ station }}</span>
        <span class="signal-state">信号待接入</span>
      </div>
    </div>
  </LayoutPanel>
</template>
<script setup lang="ts">
import LayoutPanel from './LayoutPanel.vue'

const stations = [
  '植球工位',
  '倒扣工位',
  '打标工位',
  '等离子清洗工位',
  '测试工位',
  '分选工位',
]
</script>

<style lang="scss" scoped>
.video-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  width: 100%;
  height: 100%;
  margin-top: 10px;
  .video-item {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 5px;
    align-items: center;
    justify-content: center;
    color: #5bc7fa;
    background: linear-gradient(135deg, rgba(91, 199, 250, 12%), rgba(0, 0, 0, 35%));
    border: 1px solid rgba(91, 199, 250, 25%);
    .station-name {
      font-size: 13px;
      color: #fff;
    }
    .signal-state {
      font-size: 11px;
      color: #7f8b9d;
    }
  }
}
</style>
