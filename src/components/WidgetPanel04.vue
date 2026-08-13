<template>
  <LayoutPanel title="产线设备概览">
    <div class="weather-monitor">
      <div
        v-for="(item, index) in source"
        :key="index"
        class="widget-weather-item"
      >
        <div class="weather-icon" :class="item.icon"></div>
        <div class="weather-label">{{ item.label }}</div>
        <div class="weather-value">
          <span class="value">{{ item.value }}</span>
          <span class="unit">{{ item.unit }}</span>
        </div>
      </div>
    </div>
  </LayoutPanel>
</template>
<script setup lang="ts">
import LayoutPanel from './LayoutPanel.vue'
const source = [
  {
    icon: 'fa-solid fa-temperature-three-quarters',
    label: '封装产线',
    value: '4',
    unit: '条',
  },
  {
    icon: 'fa-solid fa-shower',
    label: '测试产线',
    value: '3',
    unit: '条',
  },
  {
    icon: 'fa-solid fa-fan',
    label: '植球机',
    value: '18',
    unit: '台',
  },
  {
    icon: 'fa-solid fa-signs-post',
    label: '倒扣机',
    value: '24',
    unit: '台',
  },
  {
    icon: 'fa-solid fa-wind',
    label: '打标机',
    value: '12',
    unit: '台',
  },
  {
    icon: 'fa-solid fa-cloud-rain',
    label: '等离子清洗机',
    value: '8',
    unit: '台',
  },
  {
    icon: 'fa-solid fa-whiskey-glass',
    label: '测试机',
    value: '16',
    unit: '台',
  },
  {
    icon: 'fa-solid fa-water',
    label: '分选机',
    value: '16',
    unit: '台',
  },
  {
    icon: 'fa-solid fa-fill-drip',
    label: '辅助设备',
    value: '32',
    unit: '台',
  },
]
</script>

<style lang="scss" scoped>
.container {
  height: 100%;

  //   background-color: red;
}
.weather-monitor {
  box-sizing: border-box;
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  height: 100%;
  padding-top: 10px;

  $icon-size: 34px;
  .widget-weather-item {
    box-sizing: border-box;
    display: flex;
    display: grid;
    grid-template-rows: repeat(2, 1fr);
    grid-template-columns: $icon-size auto;
    grid-column-gap: 10px;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 0 8px;
    background-color: rgba(93, 101, 122, 16%);
    .weather-icon {
      display: flex;
      grid-row: 1 /3;
      align-items: center;
      justify-content: center;
      width: $icon-size;
      height: $icon-size;
      border: 1px solid #5bc7fa;
      border-radius: 50%;

      // box-shadow: 0 0 10px #75fbb87d;
    }
    .weather-label {
      margin-top: 10px;
      font-size: 13px;
      color: #999;
    }
    .weather-value {
      margin-bottom: 6px;
      font-size: 14px;
    }
  }
}
</style>
