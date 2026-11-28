import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Headphones } from 'lucide-react';
import { Link } from 'react-router';

const messages = [
  { date: 'Sunday gathering', series: 'Hope in the ordinary', title: 'A light that keeps shining', scripture: 'John 1:1–5', summary: 'A reflection on the hope of Christ and the light that meets us in every season.' },
  { date: 'Sunday gathering', series: 'Faith for the journey', title: 'The courage to begin again', scripture: 'Lamentations 3:22–24', summary: 'Remembering that mercy is new, and that each day offers room to take another faithful step.' },
  { date: 'Sunday gathering', series: 'Life together', title: 'Make room at the table', scripture: 'Romans 12:9–13', summary: 'A call to practise generous welcome, sincere love, and care for one another.' },
  { date: 'Sunday gathering', series: 'Rooted in grace', title: 'Grace for the growing', scripture: 'Ephesians 2:4–10', summary: 'Considering how grace gives us a new beginning and shapes the good we do together.' },
];

export default function SermonsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 px-6 py-20 text-white md:px-10 md:py-28">
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <Link to="/media" className="inline-flex items-center gap-2 text-sm font-medium text-white/65 transition hover:text-white"><ArrowLeft size={16} /> All media</Link>
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_.55fr] md:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[.22em] text-brand-300">Listen & reflect</p><h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-[-.04em] md:text-7xl">Sermons for the journey.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">Messages rooted in Scripture, shared to encourage faith in everyday life. Choose a theme and take a moment to reflect.</p></div>
            <div className="rounded-2xl border border-white/15 bg-white/[.06] p-6"><BookOpen className="text-brand-300" size={23} /><p className="mt-5 font-display text-2xl">Listen with an open heart.</p><p className="mt-2 text-sm leading-6 text-white/65">Read the passage, sit with the message, and carry one thought into the week.</p></div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-brand-300" />
      </section>

      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Message archive</p><h2 className="section-title mt-4">Words to carry with you.</h2></div><p className="max-w-md text-sm leading-6 text-ink/60">Explore a selection of sermon themes and Scripture readings for personal reflection.</p></div>
          <div className="mt-10 divide-y divide-brand-200 border-y border-brand-200">
            {messages.map((message, index) => <article key={message.title} className="grid gap-5 py-7 md:grid-cols-[100px_1fr_auto] md:items-center md:gap-8"><span className="font-display text-4xl text-brand-200">0{index + 1}</span><div><div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[.13em] text-brand-700"><span>{message.series}</span><span className="text-ink/30">·</span><span>{message.date}</span></div><h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-brand-950 md:text-3xl">{message.title}</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-ink/65">{message.summary}</p><p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-ink/55"><BookOpen size={14} /> {message.scripture}</p></div><span className="inline-flex items-center gap-2 text-xs font-semibold text-ink/45"><Headphones size={16} /> Reflection guide</span></article>)}
          </div>
          <p className="mt-6 text-xs leading-5 text-ink/45">Message themes and reflections shown here are sample editorial content. Audio and video recordings are not attached to this archive.</p>
        </div>
      </section>
      <section className="bg-brand-50 px-6 py-14 md:px-10"><div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-brand-700"><CalendarDays size={15} /> Gather with us</div><p className="mt-2 font-display text-2xl text-brand-950">Hear a message in community.</p><p className="mt-2 text-sm text-ink/60">Join Sunday worship and spend time in Scripture together.</p></div><Link to="/#gatherings" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-brand-600">Sunday gathering details <ArrowRight size={16} /></Link></div></section>
    </>
  );
}
