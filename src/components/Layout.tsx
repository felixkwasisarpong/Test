import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { site } from '../platform/site';

const links = [
  { to: '/#our-story', label: 'About' },
  { to: '/#ministries', label: 'Ministries' },
  { to: '/media', label: 'Media' },
  { to: '/sermons', label: 'Sermons' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col">
      <div className="hidden bg-brand-950 text-white sm:block">
        <div className="mx-auto flex max-w-7xl justify-end px-6 py-2 text-[10px] font-semibold uppercase tracking-[.17em] text-white/75 md:px-10">
          A welcoming community of faith <span className="mx-3 text-brand-300">·</span> Accra, Ghana
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10 md:py-4">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="brand-logo flex h-11 w-11 items-center justify-center text-white"><span className="brand-mark">✳</span></span>
            <span className="max-w-[190px] font-display text-[16px] font-bold leading-tight tracking-[-.025em] text-brand-950 sm:max-w-none sm:text-lg">{site.businessName}</span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {links.map(link => <Link key={link.to} to={link.to} className="text-[11px] font-bold uppercase tracking-[.11em] text-ink/70 transition hover:text-brand-700">{link.label}</Link>)}
            <NavLink to="/contact" className="inline-flex items-center gap-2 bg-brand-700 px-5 py-3 text-[11px] font-bold uppercase tracking-[.1em] text-white transition hover:bg-brand-900">Plan a visit <ArrowUpRight size={14} /></NavLink>
          </nav>
          <button type="button" className="p-2 text-brand-900 hover:bg-brand-50 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {open && <nav className="flex flex-col gap-1 border-t border-slate-200 bg-white px-5 py-4 lg:hidden" aria-label="Mobile navigation">{links.map(link => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="px-3 py-3 text-xs font-bold uppercase tracking-[.12em] text-ink/75 hover:bg-brand-50">{link.label}</Link>)}<NavLink to="/contact" onClick={() => setOpen(false)} className="mt-1 bg-brand-700 px-3 py-3 text-center text-xs font-bold uppercase tracking-[.1em] text-white">Plan a visit</NavLink></nav>}
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="bg-brand-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1fr_auto] md:items-end md:px-10">
          <div><Link to="/" className="font-display text-2xl font-bold tracking-tight">{site.businessName}</Link><p className="mt-4 max-w-md text-sm leading-7 text-white/65">A community of faith, hope, and love. Wherever you are on the journey, you are welcome here.</p></div>
          <div className="flex flex-col gap-3 text-[11px] font-semibold uppercase tracking-[.12em] text-white/70 md:items-end"><Link to="/#gatherings" className="hover:text-white">Gather with us</Link><Link to="/#ministries" className="hover:text-white">Find a ministry</Link><NavLink to="/contact" className="hover:text-white">Contact us</NavLink><p className="mt-3 text-xs font-normal normal-case tracking-normal text-white/50">{[site.phone, site.email].filter(Boolean).join(' · ')}</p></div>
          <p className="border-t border-white/15 pt-5 text-xs text-white/45 md:col-span-2">© {new Date().getFullYear()} {site.businessName}. All are welcome.</p>
        </div>
      </footer>
    </div>
  );
}
