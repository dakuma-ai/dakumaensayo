<script setup>
import { useI18n } from 'vue-i18n'
import SelectButton from 'primevue/selectbutton'

const { locale } = useI18n()

const languageOptions = [
  { label: 'EN', value: 'en' },
  { label: 'ES', value: 'es' }
]
</script>

<template>
  <SelectButton
      v-model="locale"
      :options="languageOptions"
      option-label="label"
      option-value="value"
      aria-label="Language selector"
  />
</template>