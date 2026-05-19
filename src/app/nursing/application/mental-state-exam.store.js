import { ref } from 'vue'
import { ExaminerApiService } from '../infrastructure/examiner-api.service'
import { MentalStateExamApiService } from '../infrastructure/mental-state-exam-api.service'

const examiners = ref([])
const mentalStateExams = ref([])

const examinerApiService = new ExaminerApiService()
const mentalStateExamApiService = new MentalStateExamApiService()

/**
 * Provides state and actions for nursing exam analytics.
 *
 * @summary Mental State Exam store.
 * @author Camila Reyes
 */
export function useMentalStateExamStore() {
    const loadExaminers = async () => {
        examiners.value = await examinerApiService.getAll()
    }

    const loadMentalStateExams = async () => {
        mentalStateExams.value = await mentalStateExamApiService.getAll()
    }

    const loadAll = async () => {
        await Promise.all([
            loadExaminers(),
            loadMentalStateExams()
        ])
    }

    return {
        examiners,
        mentalStateExams,
        loadExaminers,
        loadMentalStateExams,
        loadAll
    }
}