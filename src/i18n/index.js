import { createI18n } from 'vue-i18n'
import en from '../../public/i18n/en.json'
import es from '../../public/i18n/es.json'

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
        en,
        es
    }
})

export default i18n