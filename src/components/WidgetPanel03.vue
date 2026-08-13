<template>
  <LayoutPanel title="封装测试良率趋势">
    <div class="container" ref="container"></div>
  </LayoutPanel>
</template>
<script setup lang="ts">
import LayoutPanel from './LayoutPanel.vue'
import { nextTick, onMounted } from 'vue'
import useEcharts from '@/hooks/useEcharts'

const { container, echarts, setOption } = useEcharts()

const generateOptions = () => ({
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
    data: [...Array(30).keys()],
  },
  yAxis: {
    type: 'value',
    min: 90,
    max: 100,
    axisLabel: {
      color: '#fff',
      formatter: '{value}%',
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
      smooth: true,
      showSymbol: false,
      name: '综合良率',
      data: [
        96.2, 96.5, 96.1, 96.8, 97.0, 96.7, 97.2, 97.4, 97.1, 97.6,
        97.3, 97.8, 98.0, 97.7, 98.2, 98.1, 98.4, 98.0, 98.3, 98.5,
        98.2, 98.6, 98.4, 98.7, 98.5, 98.8, 98.6, 98.9, 98.7, 99.0,
      ],
      type: 'line',
      lineStyle: {
        width: 2,
        color: 'rgba(0, 254, 169, 1)',
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 254, 169, 0.45)' },
          { offset: 1, color: 'rgba(65, 138, 255, 0.05)' },
        ]),
      },
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 254, 169, 1)' },
          { offset: 1, color: 'rgba(65, 138, 255, 0.2)' },
        ]),
      },
    },
  ],
})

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
