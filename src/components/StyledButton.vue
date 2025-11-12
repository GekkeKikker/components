<script setup lang="ts">
// defineProps<{ text: string }>()
</script>

<template>
  <button class="my-button">
    <slot></slot>
  </button>
</template>

<style scoped>
.my-button {
  background-color: blue;
  color: white;
  padding: 10px;
}
</style>
