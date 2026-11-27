<script lang="ts">
const topologyScripts = [
  'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.1.9/p5.min.js',
  'https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.topology.min.js',
]

let topologyReady: Promise<void> | undefined

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => {
      script.remove()
      reject(new Error('Could not load the hero background'))
    }
    document.head.append(script)
  })
}

function loadTopology() {
  topologyReady ??= loadScript(topologyScripts[0]).then(() => loadScript(topologyScripts[1]))
  return topologyReady
}
</script>

<script setup lang="ts">
type TopologyEffect = {
  destroy: () => void
  resize: () => void
  p5?: {
    frameRate: (rate: number) => void
    loop: () => void
    noLoop: () => void
  }
}
type TopologyFactory = (options: {
  el: HTMLElement
  mouseControls: boolean
  touchControls: boolean
  gyroControls: boolean
  color: number
  backgroundColor: number
}) => TopologyEffect

const background = useTemplateRef<HTMLElement>('background')
const { theme } = useColorTheme()
let motion: MediaQueryList | undefined
let effect: TopologyEffect | undefined
let request = 0
let resizeTimer: number | undefined
let visibilityObserver: IntersectionObserver | undefined
let heroVisible = true

function syncAnimation() {
  if (heroVisible) effect?.p5?.loop?.()
  else effect?.p5?.noLoop?.()
}

async function updateBackground() {
  const current = ++request
  effect?.destroy()
  effect = undefined
  if (!background.value || motion?.matches) return

  try {
    await loadTopology()
    if (!background.value || current !== request) return

    const { VANTA } = window as Window & { VANTA?: { TOPOLOGY?: TopologyFactory } }
    const styles = getComputedStyle(document.documentElement)
    effect = VANTA?.TOPOLOGY?.({
      el: background.value,
      mouseControls: true,
      touchControls: false,
      gyroControls: false,
      color: Number(styles.getPropertyValue('--vanta-line')),
      backgroundColor: Number(styles.getPropertyValue('--vanta-bg')),
    })
    // Topology sizes its particle field once, so growing the canvas also needs a new field.
    if (effect) window.removeEventListener('resize', effect.resize)
    effect?.p5?.frameRate?.(30)
    syncAnimation()
  } catch {
    // The CSS hero background remains visible when the effect is unavailable.
  }
}

function scheduleResize() {
  window.clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(updateBackground, 160)
}

watch(theme, updateBackground)
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  motion.addEventListener('change', updateBackground)
  window.addEventListener('resize', scheduleResize)
  visibilityObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting
    syncAnimation()
  })
  if (background.value) visibilityObserver.observe(background.value)
  updateBackground()
})
onBeforeUnmount(() => {
  request++
  visibilityObserver?.disconnect()
  motion?.removeEventListener('change', updateBackground)
  window.removeEventListener('resize', scheduleResize)
  window.clearTimeout(resizeTimer)
  effect?.destroy()
})
</script>

<template>
  <div ref="background" class="hero-background" aria-hidden="true" />
</template>

<style scoped>
.hero-background {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  opacity: 0.64;
  mask-image: linear-gradient(90deg, transparent 4%, #0005 35%, #000 78%);
  pointer-events: none;
}
</style>
