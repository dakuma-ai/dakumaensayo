import { http } from '../../shared/infrastructure/http'
import { MentalStateExam } from '../domain/model/mental-state-exam.entity'

/**
 * Handles Mental State Exam API operations.
 *
 * @summary Mental State Exam API service.
 * @author Camila Reyes
 */
export class MentalStateExamApiService {
    async getAll() {
        const response = await http.get('/mental-state-exams')
        return response.data.map(exam => new MentalStateExam(exam))
    }
}