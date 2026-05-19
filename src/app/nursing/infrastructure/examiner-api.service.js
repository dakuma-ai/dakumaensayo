import { http } from '../../shared/infrastructure/http'
import { Examiner } from '../domain/model/examiner.entity'

/**
 * Handles examiner API operations.
 *
 * @summary Examiner API service.
 * @author Camila Reyes
 */
export class ExaminerApiService {
    async getAll() {
        const response = await http.get('/examiners')
        return response.data.map(examiner => new Examiner(examiner))
    }
}