import React from 'react';
import { Terminal } from 'lucide-react';

interface DeveloperApiConsoleProps {
  isArabic?: boolean;
}

/**
 * Developer API console.
 * No real API key store exists yet, so this page shows an empty state instead of
 * demo keys or webhook secrets. It reads and writes nothing.
 */
export const DeveloperApiConsole: React.FC<DeveloperApiConsoleProps> = ({
  isArabic = false
}) => {
  return (
    <div className="w-full min-h-[50vh] bg-[var(--color-midnight-bg)] text-slate-100 p-4 sm:p-8 font-sans" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-xl mx-auto bg-[var(--color-midnight-bg)]/70 border border-[var(--color-midnight-border)]/60 rounded-3xl p-8 text-center shadow-2xl">
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-[var(--color-midnight-border)]/40 border border-[var(--color-midnight-border)]/60 flex items-center justify-center text-[var(--color-primary-soft)]">
          <Terminal className="w-7 h-7" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          {isArabic ? 'وحدة واجهة المطورين' : 'Developer API Console'}
        </h1>
        <p className="text-sm text-slate-400 mt-3 leading-relaxed">
          {isArabic
            ? 'لا توجد مفاتيح أو Webhooks حتى الآن. ستظهر هنا المفاتيح الحقيقية عند تفعيل الواجهة.'
            : 'No API keys or webhooks yet. Real keys and deliveries will appear here once the API is enabled.'}
        </p>
      </div>
    </div>
  );
};

export default DeveloperApiConsole;
