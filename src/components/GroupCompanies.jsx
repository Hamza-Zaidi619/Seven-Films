import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { groupCompanies } from '../data/siteData'

export default function GroupCompanies({ compact = false }) {
  const reduceMotion = useReducedMotion()

  const followPointer = (event) => {
    if (compact || reduceMotion || event.pointerType !== 'mouse') return
    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    card.style.setProperty('--pointer-x', `${x * 100}%`)
    card.style.setProperty('--pointer-y', `${y * 100}%`)
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 4}deg`)
  }

  const resetPointer = (event) => {
    event.currentTarget.style.removeProperty('--tilt-x')
    event.currentTarget.style.removeProperty('--tilt-y')
  }

  return (
    <div className={`group-companies${compact ? ' group-companies--compact' : ''}`}>
      <svg className="group-companies__filters" aria-hidden="true" focusable="false" width="0" height="0">
        <filter id="spice-logo-on-dark" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="-0.15 0.15 0 0 1  -1.15 1.15 0 0 1  -1.15 0 1.15 0 1  0 0 0 1 0" />
        </filter>
      </svg>
      {groupCompanies.map((company, index) => (
        <a
          className={`group-company group-company--${company.id}`}
          key={company.id}
          href={company.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${company.name}${company.id === 'macaw' ? ' Post Production' : ''} website (opens in a new tab)`}
          onPointerMove={followPointer}
          onPointerLeave={resetPointer}
          onBlur={resetPointer}
        >
          {!compact && <span className="group-company__top"><span>Seven Films / Group</span><span>0{index + 1}</span></span>}
          <span className="group-company__art">
            <img src={company.src} alt={company.id === 'macaw' ? 'Macaw Post Production' : company.name} width={company.width} height={company.height} loading={compact ? 'eager' : 'lazy'} decoding="async" />
          </span>
          <span className="group-company__body">
            <span className="group-company__name">{company.name}{company.id === 'macaw' && <span>Post Production</span>}</span>
            {!compact && <span className="group-company__caption">A Seven Films Group Company.</span>}
            <span className="group-company__visit">{compact ? 'Visit website' : company.domain}</span>
          </span>
          <span className="group-company__arrow" aria-hidden="true"><ArrowUpRight size={compact ? 17 : 24} /></span>
        </a>
      ))}
    </div>
  )
}
