import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceVertical } from "./data";
import { BUSINESS_DETAIL_IMAGES, BUSINESS_IMAGE_STORIES } from "./service-imagery";

export function VisualServices({ onQuote }: { onQuote: (vertical: ServiceVertical) => void }) {
  return (
    <section id="business-solutions" className="bg-background py-20 lg:py-24" aria-labelledby="visual-services-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-bold text-emerald uppercase">Business solutions</p>
          <h2 id="visual-services-title" className="mt-4 font-serif text-4xl font-medium sm:text-5xl">Supplies, spaces & digital systems.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Supporting the physical and digital sides of your business, from everyday supply needs to construction and custom technology.</p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {BUSINESS_IMAGE_STORIES.map((story) => (
            <article key={story.vertical} data-reveal className="flex min-w-0 flex-col">
              <figure>
                <div className="aspect-[3/2] overflow-hidden rounded-lg bg-secondary">
                  <img src={story.image} alt={story.alt} loading="lazy" width={1536} height={1024} className="size-full object-cover" />
                </div>
                <figcaption className="mt-4 text-xs font-semibold text-emerald">{story.category}</figcaption>
              </figure>
              <h3 className="mt-2 font-serif text-3xl font-semibold">{story.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{story.caption}</p>
              <ul className="my-5 space-y-3 text-sm">
                {story.examples.map((example) => <li key={example} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald" />{example}</li>)}
              </ul>
              <Button variant="outline" onClick={() => onQuote(story.vertical)} className="mt-auto self-start">Discuss your project <ArrowUpRight /></Button>
            </article>
          ))}
        </div>
        <div className="mt-14 grid gap-8 border-t border-border pt-12 sm:grid-cols-2">
          {BUSINESS_DETAIL_IMAGES.map((story) => (
            <figure key={story.title} data-reveal className="min-w-0">
              <div className="aspect-[3/2] overflow-hidden rounded-lg bg-secondary">
                <img src={story.image} alt={story.alt} loading="lazy" width={1536} height={1024} className="size-full object-cover" />
              </div>
              <figcaption className="mt-5">
                <h3 className="font-serif text-2xl font-semibold">{story.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{story.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">Service illustrations; not photographs of completed client projects.</p>
      </div>
    </section>
  );
}