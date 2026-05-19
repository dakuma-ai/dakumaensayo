/**
 * Represents an examiner.
 *
 * @summary Examiner entity for HIGN mental state exam evaluations.
 * @author Camila Reyes
 */
export class Examiner {
    constructor({
                    id = 0,
                    firstName = '',
                    lastName = '',
                    nationalProviderIdentifier = ''
                }) {
        this.id = id
        this.firstName = firstName
        this.lastName = lastName
        this.nationalProviderIdentifier = nationalProviderIdentifier
    }

    get fullName() {
        return `${this.firstName} ${this.lastName}`
    }
}