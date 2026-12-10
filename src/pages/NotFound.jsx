import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import Button from '../components/ui/Button'
import './pages.css'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <PageHeader label="Error 404" title="This page is" accent="not here." lead="The page you are looking for has moved or never existed.">
        <div className="not-found__actions">
          <Button to="/">Back to home</Button>
          <Button to="/services" variant="ghost">
            See our services
          </Button>
        </div>
      </PageHeader>
    </>
  )
}
