import { useLanguage } from '@/context/LanguageContext'
import {
  companyInfo,
  companyVision,
  companyMission,
  coreValues,
  companyStrengths,
  partnersData,
  navigationItems,
  homeHeroSlides,
  servicesData,
  productsData,
  facilitiesData,
  equipmentData,
  faqList,
  newsArticles,
} from '@/data/htxData'
import {
  companyInfoEn,
  companyVisionEn,
  companyMissionEn,
  coreValuesEn,
  companyStrengthsEn,
  partnersDataEn,
  navigationItemsEn,
  homeHeroSlidesEn,
  servicesDataEn,
  productsDataEn,
  facilitiesDataEn,
  equipmentDataEn,
  faqListEn,
  newsArticlesEn,
} from '@/data/htxDataEn'

export function useSiteData() {
  const { lang, setLang, toggleLang, isEn, t } = useLanguage()

  return {
    lang,
    setLang,
    toggleLang,
    isEn,
    t,
    companyInfo: isEn ? companyInfoEn : companyInfo,
    companyVision: isEn ? companyVisionEn : companyVision,
    companyMission: isEn ? companyMissionEn : companyMission,
    coreValues: isEn ? coreValuesEn : coreValues,
    companyStrengths: isEn ? companyStrengthsEn : companyStrengths,
    partnersData: isEn ? partnersDataEn : partnersData,
    navigationItems: isEn ? navigationItemsEn : navigationItems,
    homeHeroSlides: isEn ? homeHeroSlidesEn : homeHeroSlides,
    servicesData: isEn ? servicesDataEn : servicesData,
    productsData: isEn ? productsDataEn : productsData,
    facilitiesData: isEn ? facilitiesDataEn : facilitiesData,
    equipmentData: isEn ? equipmentDataEn : equipmentData,
    faqList: isEn ? faqListEn : faqList,
    newsArticles: isEn ? newsArticlesEn : newsArticles,
  }
}
