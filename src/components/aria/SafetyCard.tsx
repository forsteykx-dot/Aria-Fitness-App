import { ShieldCheck, HeartPulse } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SafetyCardProps {
  title?: string;
  body: string;
  variant?: 'default' | 'caution';
  className?: string;
}

export function SafetyCard({
  title,
  body,
  variant = 'default',
  className,
}: SafetyCardProps) {
  const isCaution = variant === 'caution';
  const Icon = isCaution ? HeartPulse : ShieldCheck;

  return (
    <div
      className={cn(
        'rounded-[20px] border p-4',
        isCaution
          ? 'bg-[#FDECEF] border-[#B42343]/25 text-[#B42343]'
          : 'bg-[#EDF4E8] border-[#CFE6BF] text-[#050505]',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon
          className={cn(
            'mt-0.5 h-5 w-5 shrink-0',
            isCaution ? 'text-[#B42343]' : 'text-[#050505]'
          )}
          strokeWidth={2}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          {title ? (
            <div className="text-[15px] font-bold leading-[22px]">{title}</div>
          ) : null}
          <p
            className={cn(
              'text-[14px] leading-[21px]',
              title ? 'mt-1' : '',
              isCaution ? 'text-[#B42343]' : 'text-[#404040]'
            )}
          >
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}
