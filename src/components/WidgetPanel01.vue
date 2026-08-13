<template>
  <LayoutPanel title="设备停机对比">
    <div class="container" ref="container"></div>
  </LayoutPanel>
</template>
<script setup lang="ts">
import LayoutPanel from './LayoutPanel.vue'
import { nextTick, onMounted } from 'vue'
import useEcharts from '@/hooks/useEcharts'

const { container, echarts, setOption } = useEcharts()

const generateOptions = () => {
  return {
    legend: {
      show: true,
      right: 0,
      textStyle: {
        color: '#fff',
      },
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#000',
      borderColor: '#333',
      textStyle: {
        color: '#fff',
      },
    },
    grid: {
      left: '4%',
      right: '4%',
      bottom: '0%',
      top: '20%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#fff',
        margin: 10,
      },
      data: ['01月', '02月', '03月', '04月', '05月'],
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#fff',
        formatter: '{value}h',
      },
      splitLine: {
        lineStyle: {
          color: '#c8c8c830',
          type: 'dashed',
        },
      },
    },
    series: [
      {
        name: '计划停机',
        type: 'bar',
        emphasis: { focus: 'series' },
        data: [42, 38, 45, 32, 35],
        barWidth: 20,
        barGap: '20%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 254, 169, 1)' },
            { offset: 1, color: 'rgba(0, 254, 169, 0.1)' },
          ]),
        },
      },
      {
        name: '异常停机',
        type: 'bar',
        emphasis: { focus: 'series' },
        data: [18, 12, 16, 9, 11],
        barWidth: 20,
        barGap: '20%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(87, 153, 214, 1)' },
            { offset: 1, color: 'rgba(87, 153, 214, 0.1)' },
          ]),
        },
      },
    ],
  }
}

onMounted(() => {
  nextTick(() => {
    const options = generateOptions()
    setOption(options)
  })
})
</script>

<style lang="scss" scoped>
.container {
  height: 100%;
}
</style>
