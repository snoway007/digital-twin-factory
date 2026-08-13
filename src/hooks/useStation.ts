import {
  createVNode,
  defineComponent,
  h,
  nextTick,
  onMounted,
  onUnmounted,
  reactive,
  ref,
  render,
  shallowRef,
} from 'vue'
import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer'
import * as TWEEN from '@tweenjs/tween.js'
import * as THREE from 'three'
import { sample } from 'lodash'
import useThree from './useThree'
import WidgetLabel from '@/components/WidgetLabel.vue'

const MODEL_URL = `${import.meta.env.VITE_API_DOMAIN}/models/chip_packaging_center.glb`
const HOME_POSITION = new THREE.Vector3(0, 58, 52)
const HOME_TARGET = new THREE.Vector3(0, 2, 2)

const DEVICE_MODELS: Record<string, string> = {
  BB: '自动植球设备',
  FC: 'Panasonic MD-P300',
  LM: '激光打标设备',
  PC: '真空等离子清洗设备',
  FT: '自动测试设备',
  ST: '自动分选设备',
}

const STATUS_MAP: Record<
  string,
  { text: string; type: 'running' | 'warning' | 'offline' | 'idle' }
> = {
  RUNNING: { text: '运行中', type: 'running' },
  WARNING: { text: '告警', type: 'warning' },
  ALARM: { text: '告警', type: 'warning' },
  OFFLINE: { text: '离线', type: 'offline' },
  STOPPED: { text: '已停机', type: 'offline' },
  IDLE: { text: '待机', type: 'idle' },
}

interface DeviceObject extends THREE.Object3D {
  userData: {
    device_id?: string
    device_name?: string
    device_type?: string
    row?: string
    status?: string
    [key: string]: any
  }
}

export function useStation() {
  const { container, scene, camera, renderer, controls, loadGltf } = useThree()
  const factoryModel = shallowRef<THREE.Object3D>()
  const devices = shallowRef<DeviceObject[]>([])
  const selectedLabel = shallowRef<CSS2DObject>()
  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  const pointerDown = new THREE.Vector2()
  const inspectTweens: TWEEN.Tween<any>[] = []
  const warmingTimer = ref<number>()
  const warmingCurrent = shallowRef<DeviceObject>()
  const loading = reactive({ total: 1, loaded: 0, isLoading: true })

  const renderComponent = (component: any, props: any) => {
    const wrapper = defineComponent({ render: () => h(component, props) })
    const vnode = createVNode(wrapper)
    const host = document.createElement('div')
    render(vnode, host)
    return vnode.el as HTMLElement
  }

  const clearDeviceLabel = () => {
    if (!selectedLabel.value) return
    selectedLabel.value.removeFromParent()
    selectedLabel.value.element.remove()
    selectedLabel.value = undefined
  }

  const getDeviceStatus = (status?: string) =>
    STATUS_MAP[(status ?? 'RUNNING').toUpperCase()] ?? STATUS_MAP.RUNNING

  const showDeviceLabel = (device: DeviceObject) => {
    clearDeviceLabel()
    const id = device.userData.device_id ?? device.name
    const type = device.userData.device_type ?? id.split('_')[0]
    const status = getDeviceStatus(device.userData.status)
    const anchor = device.getObjectByName(`${id}_LABEL`) ?? device
    const label = new CSS2DObject(
      renderComponent(WidgetLabel, {
        name: device.userData.device_name ?? '生产设备',
        model: device.userData.model ?? DEVICE_MODELS[type] ?? '未配置',
        code: id,
        status: status.text,
        statusType: status.type,
      })
    )
    label.name = `${id}_DETAIL_LABEL`
    if (anchor === device) label.position.set(0, 0, 4.2)
    anchor.add(label)
    selectedLabel.value = label
  }

  const findDeviceRoot = (object: THREE.Object3D) => {
    let current: THREE.Object3D | null = object
    while (current && current !== factoryModel.value) {
      if (current.userData.device_id) return current as DeviceObject
      current = current.parent
    }
    return undefined
  }

  const onPointerDown = (event: PointerEvent) => {
    pointerDown.set(event.clientX, event.clientY)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (event.button !== 0 || !factoryModel.value || !renderer.value) return
    if (pointerDown.distanceTo(new THREE.Vector2(event.clientX, event.clientY)) > 5)
      return
    const rect = renderer.value.domElement.getBoundingClientRect()
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    )
    raycaster.setFromCamera(pointer, camera.value!)
    const intersection = raycaster.intersectObject(factoryModel.value, true)[0]
    const device = intersection && findDeviceRoot(intersection.object)
    if (device) showDeviceLabel(device)
    else clearDeviceLabel()
  }

  const bindDevicePicking = () => {
    renderer.value?.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.value?.domElement.addEventListener('pointerup', onPointerUp)
  }

  const unbindDevicePicking = () => {
    renderer.value?.domElement.removeEventListener('pointerdown', onPointerDown)
    renderer.value?.domElement.removeEventListener('pointerup', onPointerUp)
  }

  const loadModel = async () => {
    try {
      const gltf = await loadGltf(MODEL_URL)
      factoryModel.value = gltf.scene
      devices.value = []
      gltf.scene.traverse((object: DeviceObject) => {
        if (object.userData.device_id) devices.value.push(object)
        if (object instanceof THREE.Mesh) {
          object.castShadow = false
          object.receiveShadow = false
        }
      })
      scene.value!.add(gltf.scene)
      bindDevicePicking()
      loading.loaded = 1
    } finally {
      loading.isLoading = false
    }
  }

  const cameraAnimation = (
    oldPosition: THREE.Vector3,
    oldTarget: THREE.Vector3,
    newPosition: THREE.Vector3,
    newTarget: THREE.Vector3,
    duration = 1600,
    easing = TWEEN.Easing.Cubic.InOut
  ) => {
    const start = {
      px: oldPosition.x,
      py: oldPosition.y,
      pz: oldPosition.z,
      tx: oldTarget.x,
      ty: oldTarget.y,
      tz: oldTarget.z,
    }
    const stop = {
      px: newPosition.x,
      py: newPosition.y,
      pz: newPosition.z,
      tx: newTarget.x,
      ty: newTarget.y,
      tz: newTarget.z,
    }
    return new TWEEN.Tween(start)
      .to(stop, duration)
      .easing(easing)
      .onUpdate((value: typeof start) => {
        camera.value!.position.set(value.px, value.py, value.pz)
        controls.value!.target.set(value.tx, value.ty, value.tz)
        controls.value!.update()
      })
  }

  const getInspectionRoute = () => {
    if (!factoryModel.value) return []
    const points: THREE.Object3D[] = []
    factoryModel.value.traverse((object: THREE.Object3D) => {
      if (object.userData.waypoint) points.push(object)
    })
    return points
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((point) => {
        const targetName = point.userData.target_object as string
        const target = factoryModel.value!.getObjectByName(targetName)
        return {
          position: point.getWorldPosition(new THREE.Vector3()),
          target: target?.getWorldPosition(new THREE.Vector3()) ?? HOME_TARGET.clone(),
        }
      })
  }

  const stopInspectionTweens = () => {
    inspectTweens.splice(0).forEach((tween) => tween.stop())
  }

  const startInspect = () => {
    stopInspectionTweens()
    const route = getInspectionRoute()
    if (!route.length) return Promise.resolve(false)
    return new Promise<boolean>((resolve) => {
      let previousPosition = camera.value!.position.clone()
      let previousTarget = controls.value!.target.clone()
      route.forEach((point, index) => {
        const tween = cameraAnimation(
          previousPosition,
          previousTarget,
          point.position,
          point.target,
          index === 0 ? 1800 : 2400,
          TWEEN.Easing.Quadratic.InOut
        )
        if (inspectTweens.length)
          inspectTweens[inspectTweens.length - 1].chain(tween)
        inspectTweens.push(tween)
        previousPosition = point.position
        previousTarget = point.target
      })
      inspectTweens[inspectTweens.length - 1].onComplete(() => resolve(true))
      inspectTweens[0].start()
    })
  }

  const stopInspect = () => {
    stopInspectionTweens()
    cameraAnimation(
      camera.value!.position.clone(),
      controls.value!.target.clone(),
      HOME_POSITION,
      HOME_TARGET,
      1800
    ).start()
  }

  const setDeviceWarning = (device: DeviceObject, active: boolean) => {
    device.traverse((object: any) => {
      if (!(object instanceof THREE.Mesh)) return
      const updateMaterial = (source: THREE.MeshStandardMaterial) => {
        if (!source.emissive) return source
        const material = active ? source.clone() : source
        if (active) {
          material.userData.warningOriginal = source.emissive.getHex()
          material.emissive.setHex(0xff1800)
        } else {
          material.emissive.setHex(material.userData.warningOriginal ?? 0x000000)
          delete material.userData.warningOriginal
        }
        return material
      }
      object.material = Array.isArray(object.material)
        ? object.material.map(updateMaterial)
        : updateMaterial(object.material)
    })
  }

  const focusDevice = (device: DeviceObject) => {
    const center = device.getWorldPosition(new THREE.Vector3())
    cameraAnimation(
      camera.value!.position.clone(),
      controls.value!.target.clone(),
      center.clone().add(new THREE.Vector3(8, 11, 12)),
      center.clone().add(new THREE.Vector3(0, 1.6, 0)),
      1200
    ).start()
  }

  const startWarming = () => {
    const handle = () => {
      if (warmingCurrent.value) setDeviceWarning(warmingCurrent.value, false)
      const nextDevice = sample(devices.value)
      if (!nextDevice) return
      warmingCurrent.value = nextDevice
      setDeviceWarning(nextDevice, true)
      focusDevice(nextDevice)
    }
    handle()
    warmingTimer.value = window.setInterval(handle, 3500)
  }

  const stopWarming = () => {
    if (warmingCurrent.value) setDeviceWarning(warmingCurrent.value, false)
    warmingCurrent.value = undefined
    window.clearInterval(warmingTimer.value)
    stopInspect()
  }

  onMounted(() => nextTick(loadModel))
  onUnmounted(() => {
    unbindDevicePicking()
    clearDeviceLabel()
    stopInspectionTweens()
    window.clearInterval(warmingTimer.value)
  })

  return {
    container,
    loading,
    loadModel,
    startInspect,
    stopInspect,
    startWarming,
    stopWarming,
  }
}

export default useStation
