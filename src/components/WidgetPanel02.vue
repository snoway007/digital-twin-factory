<template>
  <LayoutPanel title="产线设备综合效率">
    <div class="container" ref="container"></div>
  </LayoutPanel>
</template>
<script setup lang="ts">
import LayoutPanel from './LayoutPanel.vue'
import { nextTick, onMounted } from 'vue'
import useEcharts from '@/hooks/useEcharts'

const { container, echarts, setOption } = useEcharts()

const generateOptions = (sources: any[][]) => {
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
      left: '1%',
      right: '6%',
      bottom: '0%',
      top: '20%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#fff',
        margin: 20,
      },
      data: ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    },
    yAxis: {
      type: 'value',
      min: 70,
      max: 100,
      axisLabel: {
        color: '#c8c8c8',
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
        name: '生产一部',
        type: 'line',
        symbol: 'none',
        smooth: true,
        lineStyle: {
          width: 2,
          color: 'rgba(0, 254, 169, 1)',
        },
        itemStyle: {
          color: 'rgba(0, 254, 169, 0.5)',
        },
        // areaStyle: {},
        data: sources[0],
      },
      {
        name: '生产二部',
        type: 'line',
        symbol: 'none',
        smooth: true,
        lineStyle: {
          width: 2,
          color: 'rgba(87, 153, 214, 1)',
        },
        itemStyle: {
          color: 'rgba(87, 153, 214, 0.5)',
        },
        // areaStyle: {},
        data: sources[1],
      },
      {
        name: '生产三部',
        type: 'line',
        symbol: 'none',
        smooth: true,
        lineStyle: {
          width: 2,
          color: 'rgba(241, 189, 73, 1)',
        },
        itemStyle: {
          color: 'rgba(241, 189, 73, 0.5)',
        },
        // areaStyle: {},
        data: sources[2],
      },
    ],
  }
}

onMounted(() => {
  nextTick(() => {
    const sources = [
      [86.2, 87.5, 89.1, 88.4, 90.3, 91.2, 92.1],
      [82.8, 84.1, 85.6, 87.2, 86.7, 88.9, 89.5],
      [88.6, 89.3, 90.2, 91.5, 92.4, 91.8, 93.2],
    ]
    const options = generateOptions(sources)
    setOption(options)
  })
})
</script>

<style lang="scss" scoped>
.container {
  height: 100%;
}
</style>
