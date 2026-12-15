import React from 'react';
import { Activity } from 'lucide-react';

interface SystemResilienceDashboardProps {
  isArabic?: boolean;
}

/**
 * System resilience.
 * No real monitoring source exists yet, so this page shows an empty state instead of
 * simulated breakers, latency or uptime. It reads and writes nothing.
 */
export const SystemResilienceDashboard: React.FC<SystemResilienceDashboardProps> = ({
  isArabic = false
}) => {
  return (
    <div className="w-full min-h-[50vh] bg-[var(--color-midnight-bg)] text-slate-100 p-4 sm:p-8 font-sans" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-xl mx-auto bg-[var(--color-midnight-bg)]/70 border border-[var(--color-midnight-border)]/60 rounded-3xl p-8 text-center shadow-2xl">
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-[var(--color-midnight-border)]/40 border border-[var(--color-midnight-border)]/60 flex items-center justify-center text-[var(--color-primary-soft)]">
          <Activity className="w-7 h-7" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          {isArabic ? 'مرونة النظام' : 'System Resilience'}
        </h1>
        <p className="text-sm text-slate-400 mt-3 leading-relaxed">
          {isArabic
            ? 'لم يتم ربط بيانات حيّة بعد. ستظهر هنا حالة الخدمات والاستجابة ونسبة التشغيل الحقيقية عند تفعيل المراقبة.'
            : 'No live health data is connected yet. Real service status, latency and uptime will appear here once monitoring is set up.'}
        </p>
      </div>
    </div>
  );
};

export default SystemResilienceDashboard;
