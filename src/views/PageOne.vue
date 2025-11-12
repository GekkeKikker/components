<script setup lang="ts">
import MyCard from '@/components/MyCard.vue'
import StyledButton from '@/components/StyledButton.vue'

const handleHeaderClick = () => {
  alert('De header is geklikt!')
}

const handleFooterClick = () => {
  alert('De footer is geklikt!')
}
</script>

<template>
  <h1>Pagina 1</h1>
  <StyledButton>Knop PageOne</StyledButton>

  <MyCard @headerClick="handleHeaderClick" @footerclick="handleFooterClick">
    <template #header>
      <h2>Hoofding</h2>
    </template>

    <p>Dit is de body van de card</p>

    <template #footer>
      <p>Dit is de footer</p>
    </template>
  </MyCard>
</template>
