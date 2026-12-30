import { heroLine } from '../app/site-metadata'
import Envelope from './Envelope'

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="wrap">
        <h1>Divyang Chauhan</h1>
        <div className="role">Principal Software Engineer</div>
        <p>{heroLine}</p>
        <div className="actions">
          <a className="action primary" href="#work">
            View the work <span aria-hidden="true">↓</span>
          </a>
          <a className="action" href="mailto:divyang@divyang.dev">
            <Envelope />
            Email me
          </a>
        </div>
      </div>
    </header>
  )
}
