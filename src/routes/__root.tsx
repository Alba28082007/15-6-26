import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Nexo Humano | Formación Empresarial y Desarrollo de Equipos RRHH' },
      {
        name: 'description',
        content:
          'Empresa especializada en talleres y formaciones personalizadas para departamentos de Recursos Humanos. Soluciones adaptadas para potenciar el talento y el crecimiento organizacional.',
      },
      { name: 'keywords', content: 'formación empresarial, recursos humanos, talleres RRHH, desarrollo equipos, liderazgo, Murcia' },
      { property: 'og:title', content: 'Nexo Humano | Formación Empresarial y Desarrollo de Equipos RRHH' },
      { property: 'og:description', content: 'Formaciones y talleres personalizados para fortalecer los equipos de Recursos Humanos.' },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
