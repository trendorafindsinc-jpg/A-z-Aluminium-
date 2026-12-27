export const products = [
  { id: 'sliding', name: 'Sliding window', short: 'SLIDING', description: 'A clear view with a compact, space-saving opening.', sizes: [120, 150, 180], icon: '↔' },
  { id: 'casement', name: 'Casement window', short: 'CASEMENT', description: 'A clean, outward opening window for everyday ventilation.', sizes: [110, 140, 170], icon: '⌑' },
  { id: 'door', name: 'Framed glass door', short: 'GLASS DOOR', description: 'A full-height glass entry with a refined aluminium edge.', sizes: [150, 180, 210], icon: '▯' },
  { id: 'partition', name: 'Office partition', short: 'PARTITION', description: 'Bring light through offices while defining useful spaces.', sizes: [180, 220, 260], icon: '▥' },
  { id: 'shopfront', name: 'Shopfront system', short: 'SHOPFRONT', description: 'Give a storefront a broad, considered window to the street.', sizes: [220, 260, 300], icon: '▤' },
  { id: 'curtain', name: 'Curtain wall', short: 'CURTAIN WALL', description: 'A modular glazed facade for contemporary commercial spaces.', sizes: [240, 280, 320], icon: '▦' },
] as const
export type ProductId = typeof products[number]['id']
export const finishes = [
  { id: 'graphite', name: 'Graphite', color: '#272a2c' },
  { id: 'silver', name: 'Brushed silver', color: '#a9afb0' },
  { id: 'champagne', name: 'Champagne', color: '#a88761' },
  { id: 'white', name: 'Warm white', color: '#d8d6cf' },
] as const
export const glasses = [
  { id: 'clear', name: 'Clear', color: '#9ebfc0', opacity: 0.25 },
  { id: 'smoke', name: 'Smoke', color: '#617477', opacity: 0.43 },
  { id: 'frosted', name: 'Frosted', color: '#d0d8d4', opacity: 0.74 },
] as const
export const phoneNumbers = [
  { display: '0812 704 6420', tel: '+2348127046420', wa: '2348127046420' },
  { display: '0814 295 8880', tel: '+2348142958880', wa: '2348142958880' },
]
export function whatsappLink(number: string, message: string) { return `https://wa.me/${number}?text=${encodeURIComponent(message)}` }
