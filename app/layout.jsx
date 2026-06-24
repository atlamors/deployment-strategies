import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './global.css'

export const metadata = {
  title: {
    default: 'Agent Deployment Strategies',
    template: '%s | Agent Deployment Strategies'
  },
  description:
    'Deployment options for Hermes-based customer support, lead management, and project management agents.'
}

const navbar = (
  <Navbar
    logo={
      <span style={{ fontWeight: 700, letterSpacing: 0 }}>
        Agent Deployment Strategies
      </span>
    }
  >
    <span />
  </Navbar>
)

const footer = (
  <Footer>
    <span>
      Hermes deployment architecture: manual installs now, SaaS onboarding later.
    </span>
  </Footer>
)

export default async function RootLayout({ children }) {
  const pageMap = await getPageMap()

  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          pageMap={pageMap}
          footer={footer}
          docsRepositoryBase="https://example.com"
          editLink="Edit this page"
          feedback={{ content: 'Send feedback' }}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          toc={{ backToTop: true }}
        >
          {children ?? <></>}
        </Layout>
      </body>
    </html>
  )
}
