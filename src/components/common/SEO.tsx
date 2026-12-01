import { useEffect } from 'react'
import { useSiteData } from '@/hooks/useSiteData'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

export function SEO({
  title,
  description,
  image = '/brand/logo-glass.png',
  url,
  type = 'website',
  noIndex = false,
}: SEOProps) {
  const { companyInfo, isEn } = useSiteData()

  const defaultDesc = isEn
    ? 'Green Planet Solutions Trading & Service Co., Ltd (HTX Group) - Construction & demolition waste reception, sorting, transfer, recycling at Alley 46 Lien Mac, Thuong Cat, Hanoi, and construction material distribution. Hotline: 0707 155 666.'
    : 'Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh - Tiếp nhận, thu gom, vận chuyển và tái chế chất thải rắn xây dựng (CTRXD) tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội. Trụ sở: Tầng 4, Tòa nhà Grandeur Palace, 138 Giảng Võ, Ba Đình. Hotline: 0707 155 666.'

  const resolvedDesc = description || defaultDesc
  const fullTitle = title
    ? `${title} | ${companyInfo.shortName}`
    : `${companyInfo.name} – ${companyInfo.slogan}`

  const currentUrl = url || window.location.href

  useEffect(() => {
    document.title = fullTitle

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? `property="${name}"` : `name="${name}"`
      let el = document.querySelector(`meta[${attr}]`)
      if (!el) {
        el = document.createElement('meta')
        if (isProperty) {
          el.setAttribute('property', name)
        } else {
          el.setAttribute('name', name)
        }
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    setMeta('description', resolvedDesc)
    setMeta('og:title', fullTitle, true)
    setMeta('og:description', resolvedDesc, true)
    setMeta('og:type', type, true)
    setMeta('og:url', currentUrl, true)
    setMeta('og:image', image, true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', resolvedDesc)
    setMeta('twitter:image', image)

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', currentUrl)

    const schemaId = 'seo-schema-jsonld'
    let script = document.getElementById(schemaId) as HTMLScriptElement
    if (!script) {
      script = document.createElement('script')
      script.id = schemaId
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: companyInfo.name,
      alternateName: [companyInfo.shortName, companyInfo.brandName, companyInfo.abbreviation],
      url: companyInfo.website,
      logo: `${companyInfo.website}/images/logo.png`,
      slogan: companyInfo.slogan,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: companyInfo.hotline,
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: ['Vietnamese', 'English'],
      },
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: companyInfo.officeAddress,
          addressLocality: 'Ba Dinh, Hanoi',
          addressCountry: 'VN',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: companyInfo.yardAddress,
          addressLocality: 'Hanoi',
          addressCountry: 'VN',
        },
      ],
    }

    script.textContent = JSON.stringify(schemaData)
  }, [fullTitle, resolvedDesc, image, currentUrl, type, noIndex, companyInfo])

  return null
}
