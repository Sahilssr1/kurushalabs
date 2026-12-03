import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <PageHeader label="Error 404" title="This page is not" accent="in the build." lead="The page you are looking for has moved or never existed.">
        <div style={{ marginTop: '2.5rem' }}>
          <Button to="/">Back to home</Button>
        </div>
      </PageHeader>
    </>
  )
}
