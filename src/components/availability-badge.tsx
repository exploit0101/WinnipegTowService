import { Clock3 } from 'lucide-react';

export function AvailabilityBadge() {
  return (
    <div className="availability-badge">
      <Clock3 size={17} aria-hidden="true" />
      <span>Available 24/7</span>
      <span className="availability-dot" aria-hidden="true" />
    </div>
  );
}
