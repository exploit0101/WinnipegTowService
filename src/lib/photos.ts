import type { FleetImage } from '@/components/fleet-gallery';
export const photos: FleetImage[] = [
  { id: 'flatbed-day', src: '/images/winnipeg-luxury-flatbed-day.webp', alt: 'Winnipeg Car Towing Service flatbed carrying a silver Lexus SUV', label: 'Flatbed towing', width: 1600, height: 900 },
  { id: 'luxury-transport', src: '/images/winnipeg-luxury-sedan-transport.webp', alt: 'White Winnipeg Car Towing Service flatbed carrying a black Mercedes-Benz sedan', label: 'Luxury vehicle transport', width: 1600, height: 900 },
  { id: 'flatbed-dusk', src: '/images/winnipeg-luxury-flatbed-dusk.webp', alt: 'Branded teal flatbed carrying a white Audi SUV at dusk', label: 'Vehicle transport', width: 1600, height: 900 },
  { id: 'loading', src: '/images/winnipeg-luxury-red-loading.webp', alt: 'Branded tow truck with its loading deck lowered beside a burgundy Lexus sedan', label: 'Ready for loading', width: 1600, height: 900 },
  { id: 'winter', src: '/images/winnipeg-luxury-blue-winter.webp', alt: 'Teal flatbed carrying a blue BMW SUV beside winter snowbanks', label: 'Winter towing', width: 1600, height: 900 },
  { id: 'roadside', src: '/images/winnipeg-luxury-bronze-roadside.webp', alt: 'Winnipeg Car Towing Service truck beside a champagne BMW sedan with its hood open', label: 'Roadside assistance', width: 1600, height: 900 },
];

export function photoForService(id: string): FleetImage {
  const photoId = id === 'vehicle-recovery' ? 'winter'
    : id.includes('hauling') ? 'flatbed-dusk'
    : ['battery-boost', 'battery-service', 'fuel-delivery', 'lockout', 'tire-change'].includes(id) ? 'roadside'
    : 'flatbed-day';
  return photos.find(photo => photo.id === photoId) ?? photos[0];
}
