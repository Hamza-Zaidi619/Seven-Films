import vimeoWorks from './vimeoWorks.json'

export const siteConfig = {
  showServices: true,
  showUpcomingVentures: false,
  // Temporarily disabled until client-supplied partner images are approved.
  showProductionPartners: false,
  // Contact names and direct telephone are retained in data for a later release.
  showContactPeople: false,
  showContactPhone: false,
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Network', href: '#global' },
  { label: 'Contact', href: '#contact' },
]

export const studioFacts = [
  { value: 'Pakistan', label: 'Production base' },
  { value: '08', target: 8, pad: 2, label: 'Production markets' },
  { value: '100+', target: 100, suffix: '+', label: 'TVCs, events & reality shows' },
]

export const markets = [
  'Pakistan',
  'UAE',
  'Turkey',
  'Thailand',
  'Sri Lanka',
  'Singapore',
  'Poland',
  'Malaysia',
]

// Official Seven Films channel; sorted by upload date, newest first.
export const works = [...vimeoWorks].sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt))

export const services = [
  'TV Commercials',
  'Movie Trailers',
  'Music Videos',
  'Corporate Videos',
  'Brand Videos',
  'Promo Videos',
  'Viral Videos',
  'Documentaries',
  'Feature Film',
  'Web Commercials',
  'Table Top Productions',
  'Post Production Works',
]

export const brandLogos = [
  { src: '/images/brands/pepsi.png', alt: 'Pepsi' },
  { src: '/images/brands/sunsilk.png', alt: 'Sunsilk' },
  { src: '/images/brands/lipton.png', alt: 'Lipton' },
  { src: '/images/brands/dettol.png', alt: 'Dettol' },
  { src: '/assets/brand-7up.jpeg', alt: '7UP' },
  { src: '/assets/brand-walls.png', alt: "Wall's" },
  { src: '/images/brands/spotify.png', alt: 'Spotify' },
  { src: '/images/brands/pampers.png', alt: 'Pampers' },
  { src: '/images/brands/nbp.png', alt: 'National Bank of Pakistan' },
  { src: '/images/brands/pak-suzuki.svg', alt: 'Pak Suzuki' },
  { src: '/images/brands/bank-alfalah.svg', alt: 'Bank Alfalah' },
  { src: '/images/brands/ubl.svg', alt: 'UBL' },
  { src: '/images/brands/abbott-pharma.svg', alt: 'Abbott Pharma' },
  { src: '/images/brands/aquafina.svg', alt: 'Aquafina' },
  { src: '/images/brands/kfc.png', alt: 'KFC' },
  { src: '/images/brands/cheetos.svg', alt: 'Cheetos' },
  { src: '/images/brands/blue-band.png', alt: 'Blue Band' },
  { src: '/images/brands/mezan-oil.png', alt: 'Mezan Oil' },
  { src: '/images/brands/ffc.svg', alt: 'FFC' },
  { src: '/images/brands/engro.png', alt: 'Engro' },
  { src: '/images/brands/tresemme.png', alt: 'TRESemmé' },
  { src: '/images/brands/lifebuoy.png', alt: 'Lifebuoy' },
  { src: '/images/brands/hellmanns.png', alt: "Hellmann's" },
  { src: '/images/brands/meclay-london.png', alt: 'Meclay London' },
  { src: '/images/brands/mirinda.svg', alt: 'Mirinda' },
  { src: '/images/brands/slice.png', alt: 'Slice' },
]

export const groupCompanies = [
  { id: 'macaw', name: 'Macaw', detail: 'Post Production', src: '/assets/group-macaw.jpeg', width: 1080, height: 1080, url: 'https://macawpostproduction.com/', domain: 'macawpostproduction.com' },
  { id: 'spice', name: 'Spice Studio', detail: 'Studio', src: '/assets/group-spice-studio.png', width: 800, height: 800, url: 'https://spicestudio.tv/', domain: 'spicestudio.tv' },
]

export const partnerLogos = [
  { src: '/assets/partner-macaw.png', alt: 'Macaw Post Production', url: 'https://macawpostproduction.com/' },
  { src: '/assets/partner-02.png', alt: 'OEC6 Middle East' },
  { src: '/assets/partner-03.png', alt: 'Epic Pictures' },
  { src: '/assets/partner-04.png', alt: 'ARY Digital' },
  { src: '/assets/partner-05.png', alt: 'Elite Films' },
  { src: '/assets/partner-two9two.png', alt: 'Two9Two Production Studios', url: 'https://www.facebook.com/people/Two9Two-Production-Studios/61573702607896/' },
]

export const contact = {
  website: 'www.sevenfilms.net',
  email: 'info@sevenfilms.net',
  phone: '+92 321 870 7806',
  owner: 'Salman Hasan',
  producer: 'Muhammad Yaseen',
  address: 'Office # 02, 2nd Floor, Building # 133-C, Main Khayaban-e-Ittehad, 25th Lane, Phase 07, DHA, Pakistan',
}
