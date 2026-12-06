export const serviceIds = ['local-towing', 'flatbed-towing', 'vehicle-recovery', 'battery-boost', 'lockout', 'fuel-delivery', 'tire-change', 'battery-service', 'local-hauling', 'long-distance-hauling'] as const;
export type ServiceId = typeof serviceIds[number];
export type ServiceIconName = 'truck' | 'heavy-duty' | 'motorcycle' | 'battery' | 'winch' | 'flat-tire' | 'lockout' | 'tire' | 'fuel' | 'battery-replacement';
