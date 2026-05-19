<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Button from 'primevue/button'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const goHome = () => {
  router.push('/home')
}
</script>

<template>
  <section class="page not-found-page">
    <h1>{{ t('notFound.title') }}</h1>

    <p>
      {{ t('notFound.message') }}
      <strong>{{ route.fullPath }}</strong>
    </p>

    <Button
        :label="t('notFound.button')"
        icon="pi pi-home"
        @click="goHome"
    />
  </section>
</template>