<script setup>
import Card from 'primevue/card'
import { useI18n } from 'vue-i18n'

defineProps({
  examiner: {
    type: Object,
    required: true
  },
  assignedExamCount: {
    type: Number,
    required: true
  },
  averageAssignedTotalScore: {
    type: Number,
    required: true
  }
})

const { t } = useI18n()

const formatNumber = (value) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
}
</script>

<template>
  <Card class="examiner-card">
    <template #title>
      {{ t('examinerPerformance.cardTitle') }}:
      {{ examiner.fullName }}
    </template>

    <template #subtitle>
      {{ t('examinerPerformance.subtitle') }}
    </template>

    <template #content>
      <p>
        <strong>{{ t('examinerPerformance.npi') }}:</strong>
        {{ examiner.nationalProviderIdentifier }}
      </p>

      <p>
        <strong>{{ t('examinerPerformance.assignedExamCount') }}:</strong>
        {{ assignedExamCount }}
      </p>

      <p>
        <strong>{{ t('examinerPerformance.averageAssignedTotalScore') }}:</strong>
        {{ formatNumber(averageAssignedTotalScore) }}
      </p>
    </template>
  </Card>
</template>