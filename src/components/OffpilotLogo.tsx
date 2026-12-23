import { offpilotLogo } from '@/lib/brand';

export default function OffpilotLogo({ size, className }: { size: number; className?: string }) {
  return (
    <img
      className={className ? `offpilot-logo ${className}` : 'offpilot-logo'}
      src={offpilotLogo.url}
      width={size}
      height={size}
      alt=""
    />
  );
}
