import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { SERVICE_VERTICALS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, CONTACT_LOCATIONS_LINE, COMPANY_NAME_AR, type ServiceVertical } from './data';
import { LogoMark, Wordmark } from './Logo';
import { BackToTop } from './SiteExtras';
import { QuoteForm, EMPTY_QUOTE, type QuoteFormValues } from './QuoteForm';
import { getDetailReference, HVAC_IMAGE_STORIES, BUSINESS_IMAGE_STORIES, PROCESS_REFERENCES } from './service-imagery';
import { SERVICE_LINKS, SERVICE_PAGE_CONTENT, SERVICE_SCOPE_COPY } from './service-pages';

const SHELL = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12';

export function servicePageHead(id: ServiceVertical) {
  const content = SERVICE_PAGE_CONTENT[id];
  const title = `${content.title} | Aliya Abdullah`;
  return { meta: [
    { title }, { name: 'description', content: content.overview },
    { property: 'og:title', content: title }, { property: 'og:description', content: content.overview },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] };
}

export function ServicePage({ id }: { id: ServiceVertical }) {
  const service = SERVICE_VERTICALS.find(item => item.id === id);
  const content = SERVICE_PAGE_CONTENT[id];
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quote, setQuote] = useState<QuoteFormValues>({ ...EMPTY_QUOTE, vertical: id });
  if (!service) return null;
  const stories = id === 'hvac' ? HVAC_IMAGE_STORIES.filter(item => item.image !== service.image) : BUSINESS_IMAGE_STORIES.filter(item => item.vertical === id);
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="border-b border-ink-border bg-ink text-ink-foreground">
        <div className={`${SHELL} flex flex-wrap items-center justify-between gap-4 py-5`}>
          <Link to="/" aria-label="Aliya Abdullah home" className="flex items-center gap-3"><LogoMark /><Wordmark tone="light" /></Link>
          <Button asChild variant="ghost" className="text-ink-foreground hover:bg-ink-soft hover:text-emerald-light"><Link to="/"><ArrowLeft /> Back to home</Link></Button>
        </div>
        <nav aria-label="Service pages" className={`${SHELL} flex gap-2 overflow-x-auto pb-4`}>
          {SERVICE_LINKS.map(item => <Button asChild key={item.id} variant="ghost" className={item.id === id ? 'bg-emerald text-accent-foreground hover:bg-emerald-deep hover:text-accent-foreground' : 'text-ink-muted hover:bg-ink-soft hover:text-ink-foreground'}><Link to={item.to} aria-current={item.id === id ? 'page' : undefined}>{item.label}</Link></Button>)}
        </nav>
      </header>
      <main>
        <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-ink text-ink-foreground sm:min-h-[620px]">
          <img src={service.image} alt={service.imageAlt} fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-ink/65" />
          <div className={`${SHELL} py-16 sm:py-20`}>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-light">Aliya Abdullah / {service.badge}</p>
            <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">{content.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-silver sm:text-xl">{content.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => setQuoteOpen(true)} className="h-12 bg-emerald text-accent-foreground hover:bg-emerald-deep">Discuss your project <ArrowUpRight /></Button>
              <Button asChild size="lg" variant="ghost" className="h-12 border border-ink-foreground/40 text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground"><a href={CONTACT_PHONE_HREF}><Phone /> Call our team</a></Button>
            </div>
            <p className="mt-8 text-xs text-ink-muted">{service.imageCaption}</p>
          </div>
        </section>
        <section className={`${SHELL} grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-24`}>
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">Built around your requirements</p><h2 className="mt-4 font-serif text-4xl font-semibold">A clear brief.<br />A considered solution.</h2></div>
          <div><p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{content.overview}</p><p className="mt-6 border-l-2 border-emerald pl-5 text-base font-semibold leading-relaxed">{content.outcome}</p><p className="mt-6 text-sm text-muted-foreground">Makkah Al-Mukarramah · Jeddah · Al Baha — discuss your location and project requirements with our team.</p></div>
        </section>
        <section className="border-y border-border bg-secondary/50 py-16 lg:py-24">
          <div className={SHELL}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">What we can help with</p><h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">Explore the scope.</h2>
            <div className={`mt-10 grid gap-6 ${id === 'hvac' ? 'max-w-3xl' : 'md:grid-cols-2'}`}>
              {service.subServices.map(sub => { const image = getDetailReference(id, sub.name); return <article key={sub.name} className="overflow-hidden rounded-lg border border-border bg-card"><img src={image.image} alt={image.alt} loading="lazy" width={1536} height={1024} className="aspect-[3/2] w-full object-cover" /><div className="p-6 sm:p-8"><div className="flex items-center gap-3"><sub.icon className="size-5 shrink-0 text-emerald" /><h3 className="font-serif text-3xl font-semibold">{sub.name}</h3></div><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{SERVICE_SCOPE_COPY[sub.name]}</p><Button variant="link" className="mt-4 h-auto p-0 text-emerald" onClick={() => { setQuote({ ...EMPTY_QUOTE, vertical: id, message: `I would like to discuss ${sub.name}.` }); setQuoteOpen(true); }}>Enquire about this service <ArrowUpRight /></Button></div></article>; })}
            </div>
            <p className="mt-5 text-xs text-muted-foreground">Reference images are service illustrations, not photographs of completed client projects.</p>
          </div>
        </section>
        <section className={`${SHELL} py-16 lg:py-24`}>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">A closer look</p><h2 className="mt-4 font-serif text-4xl font-semibold">Your project, in focus.</h2>
          <div className={`mt-10 grid gap-8 ${stories.length > 1 ? 'md:grid-cols-3' : ''}`}>
            {stories.map(story => <figure key={story.image}><img src={story.image} alt={story.alt} loading="lazy" width={1536} height={1024} className={`w-full rounded-lg object-cover ${stories.length === 1 ? 'aspect-[16/7]' : 'aspect-[3/2]'}`} /><figcaption className="mt-5"><h3 className="font-serif text-2xl font-semibold">{story.title}</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{story.caption}</p></figcaption></figure>)}
          </div>
          {id === 'hvac' && <div className="mt-12 grid items-center gap-8 border-t border-border pt-10 sm:grid-cols-[180px_1fr]"><img src="/images/aqeel.jpeg" alt="Eng. Aqeel ur rehman, HVAC / Air-conditioning Department" loading="lazy" className="aspect-[4/5] w-44 rounded-lg object-cover" /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">Your HVAC contact</p><h3 className="mt-3 font-serif text-3xl font-semibold">Eng. Aqeel ur rehman</h3><p className="mt-2 text-sm text-muted-foreground">HVAC / Air-conditioning Department</p><p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">New AC installations, all types of air-conditioning repairs and preventive maintenance for residential, commercial and industrial properties.</p><Button asChild variant="link" className="mt-3 p-0 text-emerald"><a href="mailto:aqile@abdullah.com"><Mail /> aqile@abdullah.com</a></Button></div></div>}
          {id === 'it' && <div className="mt-10 border-t border-border pt-8"><h3 className="font-serif text-3xl font-semibold">Explore our live QR menu experience</h3><p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Guests scan a table QR code to browse menus, while the team manages dishes, prices and menu updates in one workspace.</p><Button asChild variant="outline" className="mt-5"><a href="https://qr-menu-demo-9vhn.onrender.com/" target="_blank" rel="noopener noreferrer">Open the live demo <ArrowUpRight /></a></Button></div>}
        </section>
        <section className="bg-ink py-16 text-ink-foreground lg:py-24"><div className={SHELL}><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-light">From enquiry to delivery</p><h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">The next steps, made clear.</h2><div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{content.steps.map((step, index) => { const image = PROCESS_REFERENCES[index]; return <article key={step.title}>{image && <img src={image.image} alt={image.alt} loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />}<p className="mt-5 text-xs font-bold text-emerald-light">0{index + 1}</p><h3 className="mt-2 font-serif text-2xl font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.text}</p></article>; })}</div></div></section>
        <section className={`${SHELL} grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24`}>
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">Start with a useful brief</p><h2 className="mt-4 font-serif text-4xl font-semibold">What to share with us.</h2><ul className="mt-7 space-y-4">{content.prepare.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald" />{item}</li>)}</ul><Button size="lg" className="mt-8 bg-emerald text-accent-foreground hover:bg-emerald-deep" onClick={() => setQuoteOpen(true)}>Send your requirements <ArrowRight /></Button></div>
          <div><h2 className="font-serif text-4xl font-semibold">A few common questions.</h2><Accordion type="single" collapsible className="mt-5">{content.questions.map((item, index) => <AccordionItem key={item.question} value={String(index)}><AccordionTrigger className="text-left text-base">{item.question}</AccordionTrigger><AccordionContent className="leading-relaxed text-muted-foreground">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></div>
        </section>
        <section className="border-t border-border py-12"><div className={SHELL}><h2 className="font-serif text-3xl font-semibold">More ways we can help.</h2><div className="mt-6 flex flex-wrap gap-3">{SERVICE_LINKS.filter(item => item.id !== id).map(item => <Button key={item.id} asChild variant="outline"><Link to={item.to}>{item.label} <ArrowUpRight /></Link></Button>)}</div></div></section>
      </main>
      <footer className="bg-ink py-10 text-ink-foreground"><div className={`${SHELL} flex flex-wrap justify-between gap-8`}><div className="max-w-md"><Link to="/" className="flex items-center gap-3"><LogoMark /><Wordmark tone="light" /></Link><p lang="ar" dir="rtl" className="mt-5 text-left font-arabic text-base text-silver">{COMPANY_NAME_AR}</p><p className="mt-4 text-xs text-ink-muted">{CONTACT_LOCATIONS_LINE}</p></div><div className="flex flex-col gap-3 text-sm"><a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-emerald-light"><Mail className="size-4" />{CONTACT_EMAIL}</a><a href={CONTACT_PHONE_HREF} className="flex items-center gap-2 hover:text-emerald-light"><Phone className="size-4" />{CONTACT_PHONE}</a><Link to="/" className="mt-3 text-ink-muted hover:text-emerald-light">Return to the main website <ArrowUpRight className="inline size-4" /></Link></div></div></footer>
      <BackToTop />
      <Dialog open={quoteOpen} onOpenChange={setQuoteOpen}><DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-lg"><DialogHeader><DialogTitle className="font-serif text-3xl">Discuss your {SERVICE_LINKS.find(item => item.id === id)?.label} project</DialogTitle><DialogDescription>Share your requirements with our team.</DialogDescription></DialogHeader><QuoteForm values={quote} onChange={setQuote} idPrefix={`service-${id}`} onSent={() => setQuoteOpen(false)} /></DialogContent></Dialog>
    </div>
  );
}
