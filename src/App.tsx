import { RouterProvider } from 'react-router-dom'
import { router } from '@/routes'
import { QuoteCartProvider } from '@/context/QuoteCartContext'
import { LanguageProvider } from '@/context/LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
      <QuoteCartProvider>
        <RouterProvider router={router} />
      </QuoteCartProvider>
    </LanguageProvider>
  )
}
