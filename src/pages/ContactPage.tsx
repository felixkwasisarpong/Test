import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import ContactForm from '../components/ContactForm';
import { site } from '../platform/site';

export default function ContactPage() {
  return (
    <section className="bg-[#f5f3ed] px-6 py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-600"><ArrowLeft size={16} /> Back home</Link>
        <div className="mt-10 grid overflow-hidden rounded-3xl bg-white shadow-[0_20px_70px_-55px_rgba(16,45,35,.45)] md:grid-cols-[.8fr_1.2fr]">
          <aside className="bg-brand-950 p-8 text-white md:p-11">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-300">We would love to meet you</p>
            <h1 className="mt-5 font-display text-4xl font-medium leading-tight">Let’s make your first visit easy.</h1>
            <p className="mt-5 text-sm leading-7 text-white/70">Have a question, need prayer, or want to know what to expect? Send a note and our church team will be glad to hear from you.</p>
            <div className="mt-10 space-y-6 border-t border-white/15 pt-7">
              <div className="flex gap-4"><CalendarDays size={19} className="mt-0.5 shrink-0 text-brand-300" /><div><p className="text-xs uppercase tracking-[.13em] text-white/50">Sunday worship</p><p className="mt-1 text-sm font-semibold">9:00 AM · All welcome</p></div></div>
              <div className="flex gap-4"><MapPin size={19} className="mt-0.5 shrink-0 text-brand-300" /><div><p className="text-xs uppercase tracking-[.13em] text-white/50">A warm welcome</p><p className="mt-1 text-sm font-semibold">Come as you are</p></div></div>
              {(site.phone || site.email) && <div className="border-t border-white/15 pt-5 text-sm leading-7 text-white/75">{site.phone && <p>{site.phone}</p>}{site.email && <p>{site.email}</p>}</div>}
            </div>
          </aside>
          <div className="p-7 md:p-11"><h2 className="font-display text-2xl font-medium text-brand-950">Send us a message</h2><p className="mt-2 text-sm leading-6 text-ink/60">Share a little about what you need. We will respond using the contact details you provide.</p>{site.inquiryMode !== 'off' ? <ContactForm booking={false} /> : <p className="mt-8 rounded-xl bg-brand-50 p-5 text-sm text-ink/70">Please use the contact details listed on this page to reach {site.businessName}.</p>}</div>
        </div>
      </div>
    </section>
  );
}
