<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import { useMentalStateExamStore } from '../../../nursing/application/mental-state-exam.store'

const { t } = useI18n()

const {
  mentalStateExams,
  loadMentalStateExams
} = useMentalStateExamStore()

const totalScores = computed(() => {
  return mentalStateExams.value.map(exam => exam.totalScore)
})

const examCount = computed(() => {
  return mentalStateExams.value.length
})

const highestScore = computed(() => {
  if (totalScores.value.length === 0) return 0
  return Math.max(...totalScores.value)
})

const lowestScore = computed(() => {
  if (totalScores.value.length === 0) return 0
  return Math.min(...totalScores.value)
})

const averageScore = computed(() => {
  if (totalScores.value.length === 0) return 0

  const total = totalScores.value.reduce((sum, score) => sum + score, 0)
  return total / totalScores.value.length
})

const formatNumber = (value) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
}

onMounted(async () => {
  await loadMentalStateExams()
})
</script>

<template>
  <section class="page">
    <h1>{{ t('home.title') }}</h1>

    <p class="page-introduction">
      {{ t('home.welcome') }}
    </p>

    <Card class="analytics-card">
      <template #title>
        {{ t('home.analyticsTitle') }}
      </template>

      <template #subtitle>
        {{ t('home.analyticsSubtitle') }}
      </template>

      <template #content>
        <div class="analytics-grid">
          <article class="metric-card">
            <span>{{ t('home.examCount') }}</span>
            <strong>{{ examCount }}</strong>
          </article>

          <article class="metric-card">
            <span>{{ t('home.highestScore') }}</span>
            <strong>{{ highestScore }}</strong>
          </article>

          <article class="metric-card">
            <span>{{ t('home.lowestScore') }}</span>
            <strong>{{ lowestScore }}</strong>
          </article>

          <article class="metric-card">
            <span>{{ t('home.averageScore') }}</span>
            <strong>{{ formatNumber(averageScore) }}</strong>
          </article>
        </div>
      </template>
    </Card>
  </section>
</template>