import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="The Green Planet home">
      <img
        src="/images/logo/green-planet-logo.webp"
        srcSet="/images/logo/green-planet-logo-sm.webp 160w, /images/logo/green-planet-logo-md.webp 320w, /images/logo/green-planet-logo.webp 512w"
        sizes="(max-width: 639px) 34px, 96px"
        alt=""
        className="logo-image"
        width="512"
        height="512"
        decoding="async"
      />
      <span className="logo-type"><b>The Green Planet</b><small>Grow Green. Live Better.</small></span>
    </Link>
  )
}
