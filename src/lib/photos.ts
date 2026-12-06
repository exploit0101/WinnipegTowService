import type { FleetImage } from '@/components/fleet-gallery';
export const photos: FleetImage[] = [
  { id: 'flatbed-day', src: '/images/winnipeg-branded-flatbed-day.webp', alt: 'AI-generated teal flatbed and silver SUV, both branded Winnipeg Car Towing Service', label: 'Flatbed towing', width: 1600, height: 900, generated: true },
  { id: 'flatbed-dusk', src: '/images/winnipeg-branded-flatbed-dusk.webp', alt: 'AI-generated flatbed and sedan at dusk, both with Winnipeg Car Towing Service logos', label: 'Vehicle transport', width: 1600, height: 900, generated: true },
  { id: 'wheel-lift', src: '/images/winnipeg-branded-wheel-lift.webp', alt: 'AI-generated wheel-lift truck and sedan with Winnipeg Car Towing Service branding', label: 'Wheel-lift towing', width: 1600, height: 900, generated: true },
  { id: 'winter', src: '/images/winnipeg-branded-winter.webp', alt: 'AI-generated winter flatbed and crossover, both branded Winnipeg Car Towing Service', label: 'Winter towing', width: 1600, height: 900, generated: true },
  { id: 'loading', src: '/images/winnipeg-branded-loading.webp', alt: 'AI-generated tilted flatbed beside an SUV, both with Winnipeg Car Towing Service logos', label: 'Ready for loading', width: 1600, height: 900, generated: true },
  { id: 'roadside', src: '/images/winnipeg-branded-roadside.webp', alt: 'AI-generated roadside SUV and sedan with Winnipeg Car Towing Service branding', label: 'Roadside assistance', width: 1600, height: 900, generated: true },
];

export function photoForService(id: string): FleetImage {
  if (id === 'vehicle-recovery') return photos[3];
  if (id.includes('hauling')) return photos[1];
  if (['battery-boost', 'battery-service', 'fuel-delivery', 'lockout', 'tire-change'].includes(id)) return photos[5];
  return photos[0];
}
