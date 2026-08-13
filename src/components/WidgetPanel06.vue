<template>
  <LayoutPanel title="生产预警">
    <div class="wrap">
      <div class="item-list" ref="container">
        <div
          class="item"
          v-for="{ name, event, type, time } in list"
          :style="{ background: generateTypeColor(type, true) }"
        >
          <div
            class="item-circle"
            :style="{ background: generateTypeColor(type) }"
          ></div>

          <div class="item-name">{{ name }}</div>
          <div class="item-type">{{ event }}</div>
          <div class="item-time">{{ time }}</div>
        </div>
      </div>
    </div>
  </LayoutPanel>
</template>
<script setup lang="ts">
import LayoutPanel from './LayoutPanel.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const list = ref<any[]>([
  {
    name: 'BB-01 植球机',
    event: '植球压力偏低',
    type: 1,
    time: '08:21',
  },
  {
    name: 'FC-06 倒扣机',
    event: '键合压力异常',
    type: 3,
    time: '08:32',
  },
  {
    name: 'LM-02 打标机',
    event: '激光功率超限',
    type: 2,
    time: '09:44',
  },
  {
    name: 'FT-03 测试机',
    event: '连续低良率',
    type: 3,
    time: '12:53',
  },
  {
    name: '洁净区 A',
    event: '颗粒度超标',
    type: 3,
    time: '14:15',
  },
  {
    name: 'FC-11 倒扣机',
    event: '设备离线',
    type: 2,
    time: '14:45',
  },
  {
    name: 'PC-02 等离子清洗机',
    event: '腔体真空异常',
    type: 2,
    time: '14:59',
  },
  {
    name: 'ST-01 分选机',
    event: '分选通道卡料',
    type: 1,
    time: '16:42',
  },
  {
    name: '仓储区 WIP',
    event: '等待时间超限',
    type: 2,
    time: '17:43',
  },
  {
    name: 'BB-03 植球机',
    event: '植球偏移超差',
    type: 1,
    time: '08:21',
  },
  {
    name: 'FT-05 测试机',
    event: '接触良率下降',
    type: 3,
    time: '08:32',
  },
  {
    name: '空压站',
    event: '供气压力波动',
    type: 2,
    time: '09:44',
  },
  {
    name: 'LM-04 打标机',
    event: '打标字符缺失',
    type: 3,
    time: '12:53',
  },
  {
    name: '洁净区 B',
    event: '温湿度超限',
    type: 3,
    time: '14:15',
  },
  {
    name: 'FC-08 倒扣机',
    event: '芯片对位偏差',
    type: 2,
    time: '14:45',
  },
  {
    name: 'FT-07 测试机',
    event: '测试超时',
    type: 2,
    time: '14:59',
  },
  {
    name: 'BB-06 植球机',
    event: '焊球供料不足',
    type: 2,
    time: '15:12',
  },
  {
    name: 'PC-04 等离子清洗机',
    event: '射频功率异常',
    type: 2,
    time: '15:26',
  },
  {
    name: 'ST-03 分选机',
    event: '分档数据异常',
    type: 2,
    time: '15:48',
  },
  {
    name: '氮气供应站',
    event: '流量低于阈值',
    type: 2,
    time: '16:03',
  },
  {
    name: 'WIP 暂存区',
    event: '批次积压',
    type: 2,
    time: '16:25',
  },
  {
    name: 'FT-09 测试机',
    event: '探针卡寿命预警',
    type: 2,
    time: '16:47',
  },
  {
    name: 'LM-06 打标机',
    event: '激光器温度偏高',
    type: 2,
    time: '17:02',
  },
  {
    name: '成品库',
    event: '待检批次超时',
    type: 2,
    time: '17:28',
  },
])

const container = ref()

const generateTypeColor = (type: 1 | 2 | 3, gradual = false) => {
  const colors = {
    1: '#74fabd',
    2: '#5bc7fa',
    3: '#f1bd49',
  }
  if (gradual) {
    return `linear-gradient(90deg, ${colors[type]}77 , transparent )`
  } else {
    return colors[type]
  }
}

let timer: any
let scrollTimer: number | undefined
onMounted(() => {
  if (timer) window.clearInterval(timer)
  timer = setInterval(() => {
    if (!container.value) return
    container.value.classList.add('scroll')
    scrollTimer = window.setTimeout(() => {
      if (!timer || !container.value) return
      container.value.classList.remove('scroll')
      list.value.push(list.value.shift())
    }, 2000)
  }, 3000)
})

onUnmounted(() => {
  window.clearInterval(timer)
  window.clearTimeout(scrollTimer)
  timer = undefined
  scrollTimer = undefined
})
</script>

<style lang="scss" scoped>
@keyframes row-out {
  from {
    top: 0;
  }
  to {
    top: -36px;
  }
}
.wrap {
  height: 100%;
  overflow: hidden;
}
.item-list {
  display: flex;
  flex-direction: column;
  grid-gap: 8px;
  height: 670px;

  // overflow: hidden;
  &.scroll {
    position: relative;
    animation: row-out 1s linear forwards;
    .row:first-child {
      opacity: 0;
      transition: opacity 1s;
    }
  }
  .item {
    position: relative;
    display: flex;
    align-items: center;
    padding: 5px;
    font-size: 16px;
    .item-circle {
      position: absolute;
      left: 10px;
      width: 5px;
      height: 10px;
    }
    .item-name {
      width: 50%;
      padding-left: 15px;
    }
    .item-type {
      width: 30%;
    }
    .item-time {
      width: 20%;
      text-align: end;
    }
  }
}
</style>
