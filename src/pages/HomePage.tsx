import { ArrowRight, BookOpen, CalendarDays, Heart, MapPin, Music2, Users } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '../platform/site';

const ministries = [
  { icon: Users, title: 'Life together', text: 'Find a place to belong, build friendships, and grow in faith through every season.' },
  { icon: Music2, title: 'Worship & prayer', text: 'Make room for honest prayer, joyful worship, and quiet moments with God.' },
  { icon: BookOpen, title: 'Children & young people', text: 'A welcoming space for the next generation to learn the story of Jesus and discover their gifts.' },
  { icon: Heart, title: 'Care & compassion', text: 'Live out the love of Christ through practical care, encouragement, and service to our neighbours.' },
];

const gatherings = [
  { date: 'Every Sunday · 9:00 AM', title: 'Sunday worship', text: 'Come as you are for worship, Scripture, and time together.', icon: Music2 },
  { date: 'Every Wednesday · 6:30 PM', title: 'Bible study', text: 'Explore the Bible, bring your questions, and pray together.', icon: BookOpen },
  { date: 'Monthly · 10:00 AM', title: 'Community care morning', text: 'A morning of practical service and fellowship for all ages.', icon: Heart },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 sm:py-20 md:min-h-[590px] md:grid-cols-[1.05fr_.95fr] md:px-10 md:py-20">
          <div className="relative z-10 max-w-2xl">
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.23em] text-brand-300"><span className="h-[2px] w-8 bg-brand-300" /> Harbourlight Community Church · Accra</p>
            <h1 className="mt-7 font-display text-[2.8rem] font-semibold leading-[1.08] tracking-[-.045em] sm:text-6xl md:text-[4.35rem]">A church of faith,<br /><span className="text-brand-300">hope &amp; purpose.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg">{site.tagline && site.tagline !== 'Admin' ? site.tagline : 'We are a Bible-believing church, growing together in the love of Jesus and serving our community with hope.'}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-3 bg-brand-300 px-6 py-3.5 text-xs font-bold uppercase tracking-[.1em] text-brand-950 transition hover:bg-white">Plan your visit <ArrowRight size={16} /></Link>
              <a href="#our-story" className="inline-flex items-center gap-2 border border-white/30 px-5 py-3.5 text-xs font-bold uppercase tracking-[.1em] text-white transition hover:border-brand-300 hover:text-brand-300">Discover Harbourlight</a>
            </div>
            <div className="mt-9 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.12em] text-white/70"><CalendarDays size={17} className="text-brand-300" /> Sundays · 9:00 AM <span className="text-white/30">|</span> All are welcome</div>
          </div>
          <div className="relative mx-auto flex aspect-[1.05] w-full max-w-[440px] items-center justify-center" role="img" aria-label="A bright cross framed in a church arch">
            <div className="hero-art-glow" />
            <div className="absolute inset-[5%] rounded-full border border-white/10" />
            <div className="hero-arch"><span className="hero-cross" /><span className="absolute inset-x-0 bottom-0 h-[33%] bg-gradient-to-t from-brand-950/90 to-transparent" /></div>
            <span className="absolute bottom-[4%] right-0 bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-[.17em] text-brand-900">Come as you are</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-brand-300" />
      </section>

      <section className="border-b border-slate-200 bg-brand-50">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-6 sm:grid-cols-3 md:px-10">
          <div className="flex items-center gap-4 border-black/10 px-2 sm:border-r"><CalendarDays className="text-brand-700" size={22} /><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-ink/55">Sunday worship</p><p className="mt-1 text-sm font-bold">9:00 AM · All welcome</p></div></div>
          <div className="flex items-center gap-4 border-black/10 px-2 sm:border-r"><MapPin className="text-brand-700" size={22} /><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-ink/55">A community in</p><p className="mt-1 text-sm font-bold">Accra, Ghana</p></div></div>
          <a href="#gatherings" className="flex items-center justify-between gap-3 px-2 text-xs font-bold uppercase tracking-[.08em] text-brand-800 hover:text-brand-600"><span>Find a gathering</span><ArrowRight size={18} /></a>
        </div>
      </section>

      <section id="our-story" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-20">
          <div><p className="eyebrow">Welcome to {site.businessName}</p><h2 className="section-title mt-5">Faith that reaches beyond Sunday.</h2></div>
          <div className="max-w-2xl"><p className="text-lg leading-8 text-ink/75">Church is more than a service; it is people learning to follow Jesus in the everyday. We gather around Scripture, grow through worship and prayer, and look for practical ways to care for one another.</p><p className="mt-5 text-sm leading-7 text-ink/65">Whether faith is familiar or brand new, there is room here to take your next step. Come with your questions, your hopes, and your whole self.</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-brand-700 hover:text-brand-600">We would love to meet you <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section id="gatherings" className="scroll-mt-24 bg-[#f5f6fb] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Join us this week</p><h2 className="section-title mt-4">There is a place for you.</h2></div><p className="max-w-md text-sm leading-7 text-ink/65">Worship, learn, and serve alongside a community finding hope in Jesus and sharing it with others.</p></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {gatherings.map(({ date, title, text, icon: Icon }, index) => <article key={title} className="group relative flex min-h-[245px] flex-col border-t-4 border-brand-700 bg-white p-7 shadow-[0_14px_35px_-32px_rgba(11,16,60,.5)] transition hover:-translate-y-1"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center bg-brand-50 text-brand-700"><Icon size={21} /></span><span className="font-display text-3xl font-semibold text-brand-100">0{index + 1}</span></div><p className="mt-6 text-[10px] font-bold uppercase tracking-[.13em] text-brand-700">{date}</p><h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-brand-950">{title}</h3><p className="mt-2 text-sm leading-6 text-ink/65">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="ministries" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div className="max-w-2xl"><p className="eyebrow">Find your place</p><h2 className="section-title mt-4">Grow in faith. Serve with purpose.</h2></div><p className="max-w-md text-sm leading-7 text-ink/65">Connect with others and discover ways to put faith into action. There is room to belong at every age and stage.</p></div>
          <div className="mt-11 grid gap-x-9 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{ministries.map(({ icon: Icon, title, text }) => <article key={title} className="border-t border-brand-200 pt-5"><span className="flex h-10 w-10 items-center justify-center bg-brand-50 text-brand-700"><Icon size={21} strokeWidth={1.8} /></span><h3 className="mt-4 font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-ink/65">{text}</p></article>)}</div>
        </div>
      </section>

      <section id="beliefs" className="scroll-mt-24 relative overflow-hidden bg-brand-700 px-6 py-20 text-white md:px-10 md:py-24">
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-brand-300">Our foundation</p><h2 className="mt-4 max-w-lg font-display text-4xl font-semibold leading-tight tracking-[-.035em] md:text-5xl">Grounded in the good news of Jesus.</h2><Link to="/sermons" className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-white hover:text-brand-300">Explore messages <ArrowRight size={16} /></Link></div><div className="grid gap-7 sm:grid-cols-2"><div><h3 className="font-bold text-brand-300">Grace through Jesus</h3><p className="mt-2 text-sm leading-6 text-white/75">We believe God meets us with grace and invites us into new life through Jesus Christ.</p></div><div><h3 className="font-bold text-brand-300">Scripture as our guide</h3><p className="mt-2 text-sm leading-6 text-white/75">The Bible shapes our faith, our worship, and the way we care for our neighbours.</p></div><div><h3 className="font-bold text-brand-300">Welcome for everyone</h3><p className="mt-2 text-sm leading-6 text-white/75">We seek to welcome people with kindness and walk alongside one another in faith.</p></div><div><h3 className="font-bold text-brand-300">Love expressed through service</h3><p className="mt-2 text-sm leading-6 text-white/75">Following Jesus moves us toward compassion, generosity, and care for our community.</p></div></div></div>
      </section>

      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-7xl overflow-hidden bg-brand-950 md:grid-cols-[1fr_auto]">
          <div className="p-8 md:p-12"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-brand-300">Your first Sunday</p><h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight text-white md:text-4xl">Come as you are. Find a community.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">Our Sunday gathering is a time for worship, prayer, a message from the Bible, and getting to know one another. You are welcome to join us in Accra.</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 bg-brand-300 px-5 py-3 text-xs font-bold uppercase tracking-[.1em] text-brand-950 hover:bg-white">Plan your visit <ArrowRight size={16} /></Link></div>
          <div className="relative hidden w-60 items-center justify-center overflow-hidden bg-brand-800 md:flex"><div className="hero-art-glow !w-48" /><div className="relative z-10 font-display text-7xl font-semibold text-white/90">✳</div></div>
        </div>
      </section>
    </>
  );
}
