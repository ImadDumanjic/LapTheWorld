import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import enCommon from '../locales/en/common.json'
import enAuth from '../locales/en/auth.json'
import enProfile from '../locales/en/profile.json'
import enBlog from '../locales/en/blog.json'
import enAdmin from '../locales/en/admin.json'
import enCalendar from '../locales/en/calendar.json'
import enChampionship from '../locales/en/championship.json'
import enLiveTiming from '../locales/en/liveTiming.json'
import enTravel from '../locales/en/travel.json'
import enRaceWeekend from '../locales/en/raceWeekend.json'
import enCustomPlan from '../locales/en/customPlan.json'
import enCookie from '../locales/en/cookie.json'
import enPrivacy from '../locales/en/privacy.json'
import enTerms from '../locales/en/terms.json'
import enAccommodation from '../locales/en/accommodation.json'

import bsCommon from '../locales/bs/common.json'
import bsAuth from '../locales/bs/auth.json'
import bsProfile from '../locales/bs/profile.json'
import bsBlog from '../locales/bs/blog.json'
import bsAdmin from '../locales/bs/admin.json'
import bsCalendar from '../locales/bs/calendar.json'
import bsChampionship from '../locales/bs/championship.json'
import bsLiveTiming from '../locales/bs/liveTiming.json'
import bsTravel from '../locales/bs/travel.json'
import bsRaceWeekend from '../locales/bs/raceWeekend.json'
import bsCustomPlan from '../locales/bs/customPlan.json'
import bsCookie from '../locales/bs/cookie.json'
import bsPrivacy from '../locales/bs/privacy.json'
import bsTerms from '../locales/bs/terms.json'
import bsAccommodation from '../locales/bs/accommodation.json'

const NS = ['common', 'auth', 'profile', 'blog', 'admin', 'calendar', 'championship', 'liveTiming', 'travel', 'raceWeekend', 'customPlan', 'cookie', 'privacy', 'terms', 'accommodation']

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
        auth: enAuth,
        profile: enProfile,
        blog: enBlog,
        admin: enAdmin,
        calendar: enCalendar,
        championship: enChampionship,
        liveTiming: enLiveTiming,
        travel: enTravel,
        raceWeekend: enRaceWeekend,
        customPlan: enCustomPlan,
        cookie: enCookie,
        privacy: enPrivacy,
        terms: enTerms,
        accommodation: enAccommodation,
      },
      bs: {
        common: bsCommon,
        auth: bsAuth,
        profile: bsProfile,
        blog: bsBlog,
        admin: bsAdmin,
        calendar: bsCalendar,
        championship: bsChampionship,
        liveTiming: bsLiveTiming,
        travel: bsTravel,
        raceWeekend: bsRaceWeekend,
        customPlan: bsCustomPlan,
        cookie: bsCookie,
        privacy: bsPrivacy,
        terms: bsTerms,
        accommodation: bsAccommodation,
      },
    },
    defaultNS: 'common',
    ns: NS,
    fallbackLng: 'en',
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nLng',
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
