<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    delay?: number
    tag?: string
  }>(),
  { delay: 0, tag: 'div' },
)

const elRef = ref<HTMLElement | null>(null)
const { revealElement } = useScrollReveal()

onMounted(() => {
  revealElement(elRef.value, props.delay)
})
</script>

<template>
  <component :is="tag" ref="elRef">
    <slot />
  </component>
</template>