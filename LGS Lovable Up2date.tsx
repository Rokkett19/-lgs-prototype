import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Car, LifeBuoy, Tag, Gauge, Heart, Wrench } from "lucide-react";
import { StatusPill } from "@/components/lgs/StatusPill";
import { Shell } from "@/components/lgs/Shell";
import { useLastMinuteDeals } from "@/hooks/use-last-minute-deals";
import { GARAGES, SERVICES, TOWNS, dealPrice, serviceName } from "@/lib/lgs-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "LocalGarageSlots – Local Garage Bookings" },
    { name: "description", content: "Huntingdon, Ramsey, St Ives & St Neots – local garage bookings and motorist support." },
    { property: "og:title", content: "LocalGarageSlots – Local Garage Bookings" },
    { property: "og:description", content: "Huntingdon, Ramsey, St Ives & St Neots – local garage bookings and motorist support." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

function Index() {
  const { deals } = useLastMinuteDeals();
  const navigate = useNavigate();
  const [reg, setReg] = useState("");
  const avg = (GARAGES.reduce((t, g) => t + g.rating, 0) / GARAGES.length).toFixed(1);
  const start = (event: FormEvent) => {
    event.preventDefault();
    navigate({ to: "/book", search: reg.trim() ? { reg: reg.trim() } : {} });
  };
  return (
    <Shell home>
      <section className="grid overflow-hidden rounded-2xl bg-primary text-primary-foreground lg:grid-cols-[1.2fr_1fr]">
        <div className="p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-75">Huntingdon · Ramsey · St Ives · St Neots</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Book a trusted local garage in 60 seconds</h1>
          <p className="mt-3 max-w-lg opacity-85">Enter your number plate and we'll find independent garages near you with free slots this week.</p>
          <form onSubmit={start} className="mt-6 flex flex-col gap-2 sm:flex-row">
            <label className="min-w-0 flex-1"><span className="sr-only">Your number plate</span>
              <input value={reg} onChange={(e) => setReg(e.target.value.toUpperCase())} placeholder="AB19 XYZ" maxLength={8} autoComplete="off"
                className="w-full rounded-md border-2 border-primary-foreground bg-card px-4 py-3 font-display text-2xl font-bold uppercase tracking-[0.14em] text-foreground placeholder:opacity-40" />
            </label>
            <button className="flex items-center justify-center gap-2 rounded-md bg-primary-foreground px-5 py-3 font-bold text-primary">Start booking<ArrowRight className="h-4 w-4" /></button>
          </form>
          <p className="mt-2 text-xs opacity-70">Demo: try AB19 XYZ.</p>
        </div>
        <div className="relative hidden items-center justify-center bg-secondary/10 p-8 lg:flex" aria-hidden>
          <div className="relative w-full max-w-xs rounded-2xl bg-card p-5 text-foreground shadow-2xl">
            <div className="flex items-center gap-3"><span className="rounded-lg bg-primary p-2 text-primary-foreground"><Wrench className="h-5 w-5" /></span><div><p className="font-display font-bold">Ouse Valley Motors</p><p className="text-xs text-muted-foreground">Huntingdon · 0.8 miles · 4.8★</p></div></div>
            <div className="mt-4 rounded-lg bg-muted p-3"><p className="font-display text-lg font-bold tracking-widest">AB19 XYZ</p><p className="text-xs text-muted-foreground">Ford Focus 1.5 TDCi</p></div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-sm">MOT<StatusPill rag="green" label="OK" /></div>
              <div className="flex items-center justify-between text-sm">Tax<StatusPill rag="amber" label="Due soon" /></div>
              <div className="flex items-center justify-between text-sm">Service<StatusPill rag="red" label="Overdue" /></div>
            </div>
            <Car className="absolute -right-6 -top-8 h-16 w-16 rotate-12 rounded-xl bg-primary-foreground p-3 text-primary shadow-lg" />
          </div>
        </div>
      </section>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Link to="/book" className="flex items-center gap-4 rounded-xl bg-warning p-5 text-warning-foreground transition hover:-translate-y-0.5">
          <Car className="h-8 w-8 shrink-0" /><span><span className="block font-display text-lg font-bold">Book My Vehicle Work</span><span className="text-sm opacity-80">MOT, service, repairs and more</span></span>
        </Link>
        <Link to="/emergency" className="flex items-center gap-4 rounded-xl bg-destructive p-5 text-destructive-foreground transition hover:-translate-y-0.5">
          <LifeBuoy className="h-8 w-8 shrink-0" /><span><span className="block font-display text-lg font-bold">Emergency Breakdown Help</span><span className="text-sm opacity-90">Urgent – what to do right now</span></span>
        </Link>
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 rounded-xl border-2 border-border bg-card px-5 py-3 text-sm font-semibold">
        <li>{GARAGES.length} local garages</li><li aria-hidden>·</li><li>{avg}★ average</li><li aria-hidden>·</li><li>{TOWNS.length} towns</li>
      </ul>
      <section className="mt-10" aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="font-display text-2xl font-bold">How it works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {[["Enter your plate", "We fill in your car and show what's due."], ["Pick a garage & time", "Compare local garages, prices and free slots."], ["Garage confirms", "You get an SMS or email when they accept."]].map(([t, d], n) => (
            <li key={t} className="rounded-xl border-2 border-border bg-card p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">{n + 1}</span>
              <p className="mt-3 font-display text-lg font-bold">{t}</p><p className="text-sm text-muted-foreground">{d}</p>
            </li>))}
        </ol>
      </section>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link to="/warning-lights" className="flex items-start gap-3 rounded-xl border-2 border-border bg-card p-5 transition hover:border-primary">
          <Gauge className="h-6 w-6 shrink-0 text-primary" /><span><span className="block font-display font-bold">What's that light on my dashboard?</span><span className="text-sm text-muted-foreground">Tap the symbol for a plain-English answer.</span></span>
        </Link>
        <div className="flex items-start gap-3 rounded-xl border-2 border-border bg-card p-5">
          <Heart className="h-6 w-6 shrink-0 fill-success text-success" /><span><span className="block font-display font-bold">Local &amp; Independent</span><span className="text-sm text-muted-foreground">Only garages in our four towns, with independents highlighted – your money stays local.</span></span>
        </div>
      </div>
      <section className="mt-10" aria-labelledby="last-minute-deals">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Local garage offers</p>
            <h2 id="last-minute-deals" className="mt-1 font-display text-3xl font-bold">Last-minute deals</h2>
          </div>
          <Tag className="h-8 w-8 text-primary" />
        </div>
        {deals.length ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">{deals.map((deal) => {
            const garage = GARAGES.find((item) => item.id === deal.garageId);
            const original = SERVICES.find((service) => service.id === deal.serviceId)?.from ?? 0;
            return (
              <article key={deal.id} className="rounded-xl border-2 border-primary bg-card p-5">
                <span className="inline-flex rounded-md bg-primary px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">£{deal.discount} off</span>
                <h3 className="mt-3 font-display text-xl font-bold">{serviceName(deal.serviceId)} · {deal.slot}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{garage?.name ?? "Local garage"} · {deal.town}</p>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                  <p><span className="text-sm text-muted-foreground line-through">£{original}</span> <span className="font-display text-2xl font-bold">£{dealPrice(deal.serviceId, deal.discount)}</span></p>
                  <Link to="/book/garages" search={{ service: deal.serviceId, town: deal.town, deal: deal.id }} className="flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Book this deal<ArrowRight className="h-4 w-4" /></Link>
                </div>
              </article>
            );
          })}</div>
        ) : <p className="mt-4 rounded-xl border-2 border-border bg-card p-5 text-muted-foreground">No last-minute deals are available right now.</p>}
        <p className="mt-3 text-xs text-muted-foreground">Demo deals are stored in this browser only.</p>
      </section>
    </Shell>
  );
}
