import React, { useId, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { L } from '../../lib/translations';

/**
 * One notice strip for every disclaimer in the app.
 *
 * A disclaimer is secondary text, not page content: a hairline strip inside the
 * section, one short summary line, and the full legal wording behind a toggle.
 * The full text stays in the DOM (hidden, not removed) so screen readers and
 * find-in-page still reach it.
 */
export const SafetyNote: React.FC<{
  summary: string;
  details: React.ReactNode;
  isAr: boolean;
  className?: string;
}> = ({ summary, details, isAr, className = '' }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <section
      aria-label={isAr ? 'تنبيه' : L('Notice')}
      className={`border-y border-[#CBD5E1] dark:border-[#24476F] py-3 flex flex-col gap-2 ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-faint" aria-hidden="true" />
        <p className="flex-1 min-w-0 text-[13px] font-normal leading-relaxed text-sub">{summary}</p>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={id}
          className="shrink-0 min-h-[44px] px-1 text-xs font-normal underline text-accent cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] rounded"
        >
          {open ? (isAr ? 'أقل' : L('Less')) : isAr ? 'التفاصيل' : L('Details')}
        </button>
      </div>
      <div id={id} hidden={!open} className="text-xs leading-relaxed text-sub ps-6">
        {details}
      </div>
    </section>
  );
};

export default SafetyNote;
