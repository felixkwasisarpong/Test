import { ArrowRight, BookOpen, Headphones, PlayCircle, Radio, Video } from 'lucide-react';
import { Link } from 'react-router';

const resources = [
  { icon: PlayCircle, label: 'Watch', title: 'Messages for the week', detail: 'Revisit a Sunday message and make space to reflect on its encouragement in your own time.' },
  { icon: Headphones, label: 'Listen', title: 'Take a moment to hear', detail: 'Set aside a quiet moment for teaching, prayer, and thoughtful reflection wherever the week finds you.' },
  { icon: BookOpen, label: 'Read', title: 'Scripture for everyday life', detail: 'Return to the Bible passages that shape our shared worship and guide the way we live.' },
];

export default function MediaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 px-6 py-20 text-white md:px-10 md:py-28">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.22em] text-brand-300"><span className="h-px w-8 bg-brand-300" /> Harbourlight media</p>
          <div className="mt-7 grid gap-10 md:grid-cols-[1fr_.7fr] md:items-end">
            <div><h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-[-.04em] md:text-7xl">A little room to reflect.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">Explore messages and reflections from our church community. Take a moment, revisit a thought, and carry hope with you through the week.</p></div>
            <Link to="/sermons" className="inline-flex w-fit items-center gap-3 rounded-full bg-brand-300 px-6 py-3.5 text-sm font-semibold text-brand-950 transition hover:bg-white">Explore sermons <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-brand-300" />
      </section>

      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="eyebrow">Ways to engage</p><h2 className="section-title mt-4">Faith for wherever you are.</h2><p className="mt-5 leading-7 text-ink/65">Use these pathways to revisit a message, listen with intention, or spend time with Scripture. Our media is here to support your journey of faith.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {resources.map(({ icon: Icon, label, title, detail }, index) => <article key={label} className="group rounded-2xl border border-brand-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_18px_45px_-35px_rgba(20,47,35,.45)]"><div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700"><Icon size={22} strokeWidth={1.7} /></span><span className="font-display text-3xl text-brand-200">0{index + 1}</span></div><p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-brand-700">{label}</p><h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-brand-950">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/65">{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3ed] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl bg-brand-900 p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex items-start gap-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-300"><Radio size={22} /></span><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-300">Messages from Sunday</p><h2 className="mt-2 font-display text-3xl font-medium tracking-tight">Continue with the sermon archive.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/70">Browse message themes and Scripture references, and find a starting point for personal reflection.</p></div></div>
          <Link to="/sermons" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-300 px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-white">Browse sermons <ArrowRight size={16} /></Link>
        </div>
      </section>
      <section className="px-6 py-14 text-center md:px-10"><Video className="mx-auto text-brand-700" size={24} /><p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-ink/60">Join us in person on Sunday for worship, teaching, and community. The media library currently offers written reflections rather than audio or video recordings.</p></section>
    </>
  );
}
