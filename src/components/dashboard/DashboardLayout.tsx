import React from 'react';
import SideMenu from './SideMenu';
import PageMaxWidth from '@/components/page-max-width';

type Props = { children: React.ReactNode; title?: string };

export default function DashboardLayout({ children, title }: Props) {
  return (
    <div className="min-h-screen bg-white text-black">
      <PageMaxWidth>
        {title && <div className="pt-10 pb-6 text-3xl font-extrabold">{title}</div>}
        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-10">
          <div className="hidden md:block">
            <SideMenu />
          </div>
          <div>{children}</div>
        </div>
      </PageMaxWidth>
    </div>
  );
}




