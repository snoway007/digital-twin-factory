<template>
  <div class="device-label">
    <div class="device-label__header">
      <span class="device-label__indicator"></span>
      <span>{{ name }}</span>
    </div>
    <div class="device-label__body">
      <div class="device-label__row">
        <span>设备型号</span>
        <strong>{{ model }}</strong>
      </div>
      <div class="device-label__row">
        <span>设备编码</span>
        <strong>{{ code }}</strong>
      </div>
      <div class="device-label__row">
        <span>运行状态</span>
        <strong :class="`is-${statusType}`">{{ status }}</strong>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
interface PropsType {
  name: string
  model: string
  code: string
  status: string
  statusType: 'running' | 'warning' | 'offline' | 'idle'
}
defineProps<PropsType>()
</script>
<style lang="scss" scoped>
.device-label {
  position: relative;
  width: 310px;
  overflow: hidden;
  color: #fff;
  pointer-events: none;
  background: linear-gradient(135deg, rgba(5, 28, 55, 96%), rgba(2, 16, 34, 92%));
  border: 1px solid rgba(68, 210, 255, 78%);
  border-width: 2px;
  border-radius: 5px;
  box-shadow: 0 0 26px rgba(0, 174, 255, 38%), inset 0 0 26px rgba(0, 115, 190, 16%);
  transform: translateY(-18px);

  &::after {
    position: absolute;
    bottom: -8px;
    left: 50%;
    width: 14px;
    height: 14px;
    content: '';
    background: #03152b;
    border-right: 1px solid rgba(68, 210, 255, 78%);
    border-bottom: 1px solid rgba(68, 210, 255, 78%);
    transform: translateX(-50%) rotate(45deg);
  }

  &__header {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 15px 18px;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 1px;
    background: linear-gradient(90deg, rgba(0, 137, 211, 48%), transparent);
    border-bottom: 1px solid rgba(87, 206, 255, 24%);
  }

  &__indicator {
    width: 10px;
    height: 10px;
    background: #24e9ff;
    border-radius: 50%;
    box-shadow: 0 0 8px #24e9ff;
  }

  &__body {
    padding: 12px 18px 16px;
  }

  &__row {
    display: grid;
    grid-template-columns: 86px 1fr;
    gap: 14px;
    align-items: center;
    min-height: 34px;
    font-size: 16px;

    span {
      color: rgba(184, 220, 239, 72%);
    }

    strong {
      overflow: hidden;
      font-weight: 600;
      color: #eefaff;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .is-running {
      color: #46f0a2;
    }

    .is-warning {
      color: #ffc857;
    }

    .is-offline {
      color: #ff6b6b;
    }

    .is-idle {
      color: #79bfff;
    }
  }
}
</style>
