import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ROUTE_TITLES = {
  '/homedashboard': 'Home Overview',
  '/projectdetails': 'Project Details',
  '/dailyupdatesfeed': 'Daily Updates',
  '/paymentmanagement': 'Payment Escrow',
  '/documentsandvault': 'Documents & Vault',
  '/constructiontimeline': 'Construction Timeline',
  '/siteprogressgallery': 'Site Gallery',
  '/materialselections': 'Material Selections',
};

export default function Header() {
  const { pathname } = useLocation();
  const title = ROUTE_TITLES[pathname.toLowerCase()] || 'Home Overview';

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 px-gutter flex items-center justify-between gap-space-sm">
        <Link to="/homedashboard" className="flex items-center gap-space-sm min-w-0">
          <img
            alt="BuildCraft Logo"
            className="h-8 w-auto object-contain flex-shrink-0"
            src="https://lh3.googleusercontent.com/aida/AEtjO1W-fiCpjhw25sckCvjvKxcnLQJ-wXhdhih6HIFE9udmpwWnyyS83H1sO23EvDOzaqLNrdhJfq2wJPw5CVsMMSgsbban1ZNdYN31rAak5MdXZEEtfzrKAm4i0pXyDG0bGDEAq410nD1iZK6Wo77ljCBEiIEO-4BHay6EUFL6kYez37TLjROV8mUHqD6z7BiIcFmmqCXSREzbSnLJ9gc62yxo4gPQmfhyvZGLULG-BFL7mU1Ywyx5E0wy3g"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider truncate">
              BuildCraft Residence
            </span>
            <h1 className="font-headline-sm text-headline-sm text-on-surface truncate leading-tight">
              {title}
            </h1>
          </div>
        </Link>
        <div className="flex items-center gap-space-xs flex-shrink-0">
          <Link
            to="/dailyupdatesfeed"
            aria-label="Notifications"
            className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary ring-2 ring-surface-container-lowest" />
          </Link>
          <Link
            to="/projectdetails"
            aria-label="Homeowner Profile"
            className="w-11 h-11 flex items-center justify-center rounded-full hover:opacity-90 transition-opacity"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover shadow-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7z-HSF4rdhyOHxLBtNyV0KIECvWswkVQGJE8u7gMs6NRyhBbjFBiCtaHoW1Igp0PxtZ3I-AIrMVn2aVivvUyQY3B90bjjHOs4Eaov7QqK2Uc7Gxkrk8ZBnpqlrBrnfmTyh-tS14zotHaGg6F1T2_z5nZ4R81feM1exOE_jhAPmiazt8QTFsnZZLa-6kB1JdQ_VH66_or4Vr-HmdxpVN61ncIcmaHTJ2XnZfacytlSL4WKmBotKAZ1"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
