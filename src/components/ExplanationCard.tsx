import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type Props = {
  title: ReactNode;
  brief?: ReactNode;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  heading?: 'h3' | 'h4';
};

export default function ExplanationCard({
  title, brief, icon, children, className = '', heading: Heading = 'h3',
}: Props) {
  return (
    <details name="bioextractos-detalle" className={`explanation-card self-start min-w-0 rounded-2xl border border-emerald-900/50 bg-slate-900/80 shadow-sm hover:border-emerald-600/60 ${className}`}>
      <summary className="cursor-pointer rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:p-5">
        <Heading className="flex items-start gap-3 text-sm leading-snug">
          {icon && <span aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-400">{icon}</span>}
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-white">{title}</span>
            {brief && <span className="mt-1 block text-xs font-normal leading-relaxed text-gray-300">{brief}</span>}
          </span>
          <ChevronDown aria-hidden="true" className="explanation-chevron mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        </Heading>
      </summary>
      <div className="mx-4 border-t border-white/10 pb-4 pt-3 text-xs leading-relaxed text-gray-300 sm:mx-5 sm:pb-5">
        {children}
      </div>
    </details>
  );
}
