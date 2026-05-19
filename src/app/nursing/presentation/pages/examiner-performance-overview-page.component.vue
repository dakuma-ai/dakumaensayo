<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useMentalStateExamStore } from '../../application/mental-state-exam.store'
import ExaminerPerformanceCardComponent from '../component/examiner-performance-card.component.vue'

const { t } = useI18n()

const {
  examiners,
  mentalStateExams,
  loadAll
} = useMentalStateExamStore()

const examinerPerformance = computed(() => {
  return examiners.value.map(examiner => {
    const assignedExams = mentalStateExams.value.filter(exam => {
      return exam.examinerId === examiner.id
    })

    const assignedExamCount = assignedExams.length

    const averageAssignedTotalScore = assignedExamCount === 0
        ? 0
        : assignedExams.reduce((sum, exam) => sum + exam.totalScore, 0) / assignedExamCount

    return {
      examiner,
      assignedExamCount,
      averageAssignedTotalScore
    }
  })
})

onMounted(async () => {
  await loadAll()
})
</script>

<template>
  <section class="page">
    <h1>{{ t('examinerPerformance.title') }}</h1>

    <div class="examiner-grid">
      <ExaminerPerformanceCardComponent
          v-for="performance in examinerPerformance"
          :key="performance.examiner.id"
          :examiner="performance.examiner"
          :assigned-exam-count="performance.assignedExamCount"
          :average-assigned-total-score="performance.averageAssignedTotalScore"
      />
    </div>
  </section>
</template>