import {
  ArrowRight,
  BadgeCheck,
  Gem,
  Heart,
  Instagram,
  MessageCircle,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { OrderForm } from "@/components/order-form";
import { Reveal } from "@/components/reveal";
import { SafeImage } from "@/components/safe-image";
import { brand, getWhatsAppUrl } from "@/content/brand";
import {
  faqs,
  featuredVideos,
  gallery,
  hero,
  offerings,
  processSteps,
  proof,
  stats,
} from "@/content/site-content";

const nav = [
  { label: "Pieces", href: "#pieces" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Order", href: "#order" },
];

export default function Home() {
  return (
    <main>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-porcelain/30 bg-ink/70 px-4 text-porcelain shadow-soft backdrop-blur-md">
          <a href="#" className="flex items-center gap-2 font-display text-xl font-semibold">
            <span className="flex size-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">
              RE
            </span>
            <span className="hidden sm:inline">{brand.name}</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-porcelain/75 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-porcelain">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 items-center gap-2 rounded-full bg-porcelain px-4 text-sm font-semibold text-ink transition hover:bg-gold"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Message
          </a>
        </div>
      </header>

      <section className="relative min-h-[86svh] overflow-hidden bg-ink text-porcelain">
        <div className="absolute inset-0">
          <SafeImage
            src="/photos/25-DX4B-d9hOxE.jpg"
            alt="Custom anniversary resin frame with photo, flowers, gold detail, and stand"
            priority
            sizes="100vw"
            className="opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
          <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[86svh] max-w-7xl items-end px-5 pb-14 pt-28 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-porcelain/25 bg-porcelain/10 px-4 py-2 text-sm text-porcelain/90 backdrop-blur">
              <Sparkles className="size-4 text-gold" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="font-display text-6xl font-semibold leading-[0.92] text-balance sm:text-7xl lg:text-8xl">
              {brand.name}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-porcelain/90 sm:text-2xl">
              {hero.title}
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-porcelain/70">
              {hero.text}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-base font-semibold text-ink shadow-glow transition hover:bg-porcelain"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                {brand.primaryAction}
              </a>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-porcelain/30 px-6 py-3 text-base font-semibold text-porcelain transition hover:border-porcelain hover:bg-porcelain/10"
              >
                <Instagram className="size-5" aria-hidden="true" />
                {brand.secondaryAction}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-coal/10 bg-porcelain">
        <div className="mx-auto grid max-w-7xl gap-px px-5 py-5 sm:grid-cols-3 sm:px-8 lg:px-10">
          {stats.map((item) => (
            <div key={item.label} className="flex items-center justify-between py-4 sm:block">
              <p className="font-display text-5xl font-semibold text-rose">{item.value}</p>
              <p className="mt-1 text-sm text-coal/60">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pieces" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase text-rose">Made to order</p>
              <h2 className="font-display text-5xl font-semibold leading-none text-balance sm:text-6xl">
                Choose the piece. Share the memory. Let the details carry it.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-coal/70 lg:justify-self-end">
              {hero.note} Prices shown here are starter guesses for review. Final pricing depends
              on size, materials, and detail.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((item, index) => (
              <Reveal
                key={item.name}
                delay={index * 0.04}
                className="group overflow-hidden rounded-lg border border-coal/10 bg-porcelain shadow-soft"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <h3 className="font-display text-3xl font-semibold leading-none">
                      {item.name}
                    </h3>
                    <span className="shrink-0 rounded-full border border-gold/40 px-3 py-1 text-xs font-semibold text-rose">
                      Guess
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gold">{item.price}</p>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-coal/70">{item.text}</p>
                  <a
                    href={getWhatsAppUrl(`Hi Resin Eleganceee, I want to ask about ${item.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-rose"
                  >
                    Ask about this
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-ink px-5 py-20 text-porcelain sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-lg bg-coal">
            <SafeImage
              src="/photos/65-DVoTqhpDFov.jpg"
              alt="Artist arranging a lit resin photo piece with preserved flowers"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </Reveal>

          <div>
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase text-gold">The order path</p>
              <h2 className="font-display text-5xl font-semibold leading-none text-balance sm:text-6xl">
                A custom piece should feel personal before it is even made.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-porcelain/70">
                Message first. Confirm the details. Then the piece is handmade with the names,
                flowers, photos, dates, and colors that matter.
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-porcelain/10 border-y border-porcelain/10">
              {processSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.05}>
                  <div className="grid gap-4 py-6 sm:grid-cols-[4rem_1fr]">
                    <p className="font-display text-4xl font-semibold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                      <p className="mt-2 leading-7 text-porcelain/70">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-porcelain py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase text-rose">Real reels</p>
              <h2 className="font-display text-5xl font-semibold leading-none">
                Recent work in motion.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-coal/70">
              Saved from Instagram so the site keeps showing the work even after the original links
              expire.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[calc((100vw-80rem)/2+2.5rem)] no-scrollbar">
          {featuredVideos.map((item) => (
            <div
              key={item.video}
              className="relative aspect-[9/16] w-[72vw] shrink-0 overflow-hidden rounded-lg bg-ink shadow-soft sm:w-72"
            >
              <video
                className="size-full object-cover"
                poster={item.poster}
                src={item.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 text-porcelain">
                <p className="text-sm font-semibold">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase text-rose">Gallery</p>
              <h2 className="font-display text-5xl font-semibold leading-none text-balance sm:text-6xl">
                Keepsakes for love stories, homes, rituals, and daily wear.
              </h2>
            </div>
            <div className="grid gap-3 text-sm text-coal/70 sm:grid-cols-2">
              {proof.map((item) => (
                <p key={item} className="flex gap-2 rounded-lg border border-coal/10 bg-porcelain p-4">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid auto-rows-[18rem] gap-5 md:grid-cols-4">
            {gallery.map((item, index) => (
              <Reveal
                key={item.image}
                delay={index * 0.04}
                className={[
                  "group relative overflow-hidden rounded-lg bg-mist shadow-soft",
                  index === 0 ? "md:col-span-2 md:row-span-2" : "",
                  index === 2 ? "md:row-span-2" : "",
                  index === 4 ? "md:col-span-2" : "",
                ].join(" ")}
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-porcelain">
                  <p className="text-sm font-semibold">{item.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="order" className="bg-[linear-gradient(180deg,#fffdf8_0%,#f2e2d7_100%)] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase text-rose">Custom orders</p>
            <h2 className="font-display text-5xl font-semibold leading-none text-balance sm:text-6xl">
              Send the idea. Get a clear answer before you order.
            </h2>
            <p className="mt-5 text-lg leading-8 text-coal/70">
              Tell Resin Eleganceee what you want made, when you need it, and what memory it
              should hold. The message opens in WhatsApp with your details ready.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Heart, label: "Photos and flowers" },
                { icon: Gem, label: "Names and dates" },
                { icon: PackageCheck, label: "Gift ready packing" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-lg border border-coal/10 bg-porcelain p-4">
                  <Icon className="mb-3 size-5 text-gold" aria-hidden="true" />
                  <p className="text-sm font-semibold text-coal">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-lg border border-coal/10 bg-porcelain p-5 shadow-soft sm:p-8">
            <OrderForm />
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase text-rose">Questions</p>
            <h2 className="font-display text-5xl font-semibold leading-none">
              A few details before you message.
            </h2>
          </Reveal>

          <div className="divide-y divide-coal/10 border-y border-coal/10">
            {faqs.map((item, index) => (
              <Reveal key={item.question} delay={index * 0.04}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-xl font-semibold">
                    {item.question}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-coal/20 text-base transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-7 text-coal/70">{item.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-10 text-porcelain sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-3xl font-semibold">{brand.name}</p>
            <p className="mt-1 text-sm text-porcelain/60">
              By {brand.artist}. {brand.cityLine}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition hover:bg-porcelain"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Message to order
            </a>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-porcelain/20 px-5 text-sm font-semibold transition hover:bg-porcelain/10"
            >
              <Instagram className="size-4" aria-hidden="true" />
              Instagram
            </a>
          </div>
        </div>
      </footer>

    </main>
  );
}
