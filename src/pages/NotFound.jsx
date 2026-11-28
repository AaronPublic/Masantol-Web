import { Link } from 'react-router-dom'
import { Compass, House } from '@phosphor-icons/react'
import './NotFound.css'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <Compass size={72} weight="duotone" className="not-found__icon" aria-hidden="true" />
        <p className="not-found__code">404</p>
        <h1>Page not found</h1>
        <p>Sorry, we couldn’t find that page. It may have moved, or the link may be wrong.</p>
        <Link to="/" className="btn btn--green">
          <House size={20} aria-hidden="true" /> Back to Home
        </Link>
      </div>
    </section>
  )
}
