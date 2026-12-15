import React from 'react';
import { L } from '../lib/translations';
import { Building2 } from 'lucide-react';

interface BusinessTenancyViewProps {
  isArabic?: boolean;
}

/**
 * Institutions & multi-seat accounts.
 * There is no real institution data source yet, so this page shows an empty state
 * instead of sample tenants or members. It reads and writes nothing.
 */
export const BusinessTenancyView: React.FC<BusinessTenancyViewProps> = ({
  isArabic = false
}) => {
  return (
    <div className="w-full min-h-[50vh] bg-[var(--color-midnight-bg)] text-slate-100 p-4 sm:p-8 font-sans" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-xl mx-auto bg-[var(--color-midnight-bg)]/70 border border-[var(--color-midnight-border)]/60 rounded-3xl p-8 text-center shadow-2xl">
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-[var(--color-midnight-border)]/40 border border-[var(--color-midnight-border)]/60 flex items-center justify-center text-[var(--color-primary-soft)]">
          <Building2 className="w-7 h-7" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          {isArabic ? 'إدارة المؤسسات والمشتركين المتعددين' : L('Business & Multi-Tenant Management')}
        </h1>
        <p className="text-sm text-slate-400 mt-3 leading-relaxed">
          {isArabic
            ? 'لا توجد مؤسسات مسجلة حتى الآن. ستظهر هنا المؤسسات الحقيقية ومقاعدها عند إضافتها.'
            : 'No institutions yet. Real institutions and their seats will appear here once they are added.'}
        </p>
      </div>
    </div>
  );
};

export default BusinessTenancyView;
