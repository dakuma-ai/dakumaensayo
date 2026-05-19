<script setup>
import Button from 'primevue/button'
import LanguageSwitcherComponent from './language-switcher.component.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <header class="app-toolbar">
    <div class="brand">
      <img
          src="/high-logo.png"
          alt="HIGN Logo"
          class="brand-logo"
      />

      <span class="brand-name">
        Hartford Institute for Geriatric Nursing
      </span>
    </div>

    <nav class="toolbar-navigation" aria-label="Main navigation">
      <RouterLink to="/home">
        <Button
            :label="t('toolbar.home')"
            text
        />
      </RouterLink>

      <RouterLink to="/nursing/examiner-performance-overview">
        <Button
            :label="t('toolbar.examinerPerformanceOverview')"
            text
        />
      </RouterLink>

      <LanguageSwitcherComponent />
    </nav>
  </header>
</template>