import type { FleetImage } from '@/components/fleet-gallery';
export const photos: FleetImage[] = [
  { id: 'flatbed-day', src: '/images/winnipeg-luxury-flatbed-day.webp', alt: 'Winnipeg Car Towing Service flatbed carrying a silver Lexus SUV', label: 'Flatbed towing', width: 1600, height: 900 },
  { id: 'flatbed-dusk', src: '/images/winnipeg-luxury-flatbed-dusk.webp', alt: 'Branded teal flatbed carrying a white Audi SUV at dusk', label: 'Vehicle transport', width: 1600, height: 900 },
  { id: 'luxury-transport', src: '/images/winnipeg-luxury-transport.webp', alt: 'White Winnipeg Car Towing Service flatbed carrying a grey Mercedes-Benz SUV', label: 'Luxury vehicle transport', width: 1600, height: 900 },
  { id: 'winter', src: '/images/winnipeg-luxury-winter.webp', alt: 'Teal flatbed carrying a silver BMW SUV beside winter snowbanks', label: 'Winter towing', width: 1600, height: 900 },
  { id: 'loading', src: '/images/winnipeg-luxury-loading.webp', alt: 'Branded tow truck with its loading deck lowered beside a white Lexus SUV', label: 'Ready for loading', width: 1600, height: 900 },
  { id: 'roadside', src: '/images/winnipeg-luxury-roadside.webp', alt: 'Winnipeg Car Towing Service truck beside a Mercedes-Benz SUV with its hood open', label: 'Roadside assistance', width: 1600, height: 900 },
];

export function photoForService(id: string): FleetImage {
  if (id === 'vehicle-recovery') return photos[3];
  if (id.includes('hauling')) return photos[1];
  if (['battery-boost', 'battery-service', 'fuel-delivery', 'lockout', 'tire-change'].includes(id)) return photos[5];
  return photos[0];
}
