<script setup lang="ts">
// const emit = defineEmits<{
//   // <eventName>: <expected arguments>
//   change: []
//   update: [value: number] // named tuple syntax
// }>()

const emit = defineEmits<{
  headerClick: []
  footerclick: []
}>()
</script>

<template>
  <div class="card">
    <header @click="emit('headerClick')" class="card-header">
      <slot name="header"></slot>
    </header>
    <div class="card-body">
      <slot></slot>
    </div>
    <footer @click="emit('footerclick')" class="card-footer">
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
  display: flex;
  flex-direction: column;
}
.card-header,
.card-footer {
  background-color: #f5f5f5;
  color: #333;
  padding: 5px;
}
.card-body {
  padding: 10px;
  flex: 1;
}
</style>
