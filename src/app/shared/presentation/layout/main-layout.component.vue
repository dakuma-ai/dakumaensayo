<script setup>
import ToolbarComponent from '../component/toolbar.component.vue'
</script>

<template>
  <ToolbarComponent />

  <main class="app-content">
    <RouterView />
  </main>
</template>