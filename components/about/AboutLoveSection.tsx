"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";

const CARD_GAP = 20;

const testimonials = [
  {
    quote:
      "Booked movie seats and a play slot on VYBZ the same evening. Both QRs scanned fine at entry.",
    name: "Ananya Reddy",
    role: "Product designer · Hyderabad",
    category: "Movies + Play",
    avatar: "/images/about/about-avatar-ananya.jpg",
    cover: "/images/about/about-card-movies.jpg",
  },
  {
    quote:
      "Comedy nights, parks and movies used to mean three different sites. On VYBZ I browse and pay in one place.",
    name: "Karthik Mehta",
    role: "Founder · Bengaluru",
    category: "Events",
    avatar: "/images/about/about-avatar-karthik.jpg",
    cover: "/images/about/about-card-events.jpg",
  },
  {
    quote:
      "Cancelled a play booking from the ticket page. The refund followed VYBZ’s policy and landed on my UPI.",
    name: "Meera Sharma",
    role: "Marketing lead · Mumbai",
    category: "Play",
    avatar: "/images/about/about-avatar-meera.jpg",
    cover: "/images/about/about-card-play.jpg",
  },
  {
    quote:
      "Booked an activity and a concert on VYBZ. Both tickets stayed under Profile with directions ready.",
    name: "Rohan Iyer",
    role: "Student · Chennai",
    category: "Activities",
    avatar: "/images/about/about-avatar-rohan.jpg",
    cover: "/images/about/about-love-park.jpg",
  },
  {
    quote:
      "Weekend bowling with friends took two minutes on VYBZ. Slot confirmed, QR ready before we left home.",
    name: "Sneha Kapoor",
    role: "UX researcher · Pune",
    category: "Play",
    avatar: "/images/about/about-avatar-ananya.jpg",
    cover: "/images/about/lux-love-bowling.jpg",
  },
  {
    quote:
      "Found a late-night show near Raidurg, paid on UPI, and walked in with the M-ticket. No app juggling.",
    name: "Arjun Nair",
    role: "Software engineer · Hyderabad",
    category: "Movies",
    avatar: "/images/about/about-avatar-karthik.jpg",
    cover: "/images/about/lux-pillar-movies.jpg",
  },
  {
    quote:
      "Family day at Wonderla was seamless — tickets, timing and directions all sat under one VYBZ booking.",
    name: "Divya Krishnan",
    role: "Teacher · Kochi",
    category: "Activities",
    avatar: "/images/about/about-avatar-meera.jpg",
    cover: "/images/about/about-why-park.jpg",
  },
  {
    quote:
      "Booked turf football after work. The venue chip and map link made the meetup dead simple.",
    name: "Vikram Singh",
    role: "Ops lead · Delhi",
    category: "Play",
    avatar: "/images/about/about-avatar-rohan.jpg",
    cover: "/images/about/lux-love-court.jpg",
  },
  {
    quote:
      "Shared the event ticket QR with my group from Profile. Everyone got in without forwarding PDFs.",
    name: "Nikita Bose",
    role: "Content lead · Kolkata",
    category: "Events",
    avatar: "/images/about/about-avatar-ananya.jpg",
    cover: "/images/about/vybe-friends-event.jpg",
  },
  {
    quote:
      "From discovering a gig to checkout felt clean. VYBZ keeps movies, events and play in one habit.",
    name: "Farhan Ali",
    role: "Photographer · Hyderabad",
    category: "Discovery",
    avatar: "/images/about/about-avatar-karthik.jpg",
    cover: "/images/about/about-disco-drink.jpg",
  },
];

export function AboutLoveSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeName, setActiveName] = useState(testimonials[0]?.name ?? "");

  const updateActive = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;
    const center = node.scrollLeft + node.clientWidth / 2;
    let closest = testimonials[0]?.name ?? "";
    let best = Number.POSITIVE_INFINITY;
    node.querySelectorAll<HTMLElement>("[data-love-card]").forEach((card) => {
      const mid = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(mid - center);
      if (dist < best) {
        best = dist;
        closest = card.dataset.loveCard ?? closest;
      }
    });
    setActiveName(closest);
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    updateActive();
    node.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      node.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [updateActive]);

  function scrollByCard(direction: -1 | 1) {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>("[data-love-card]");
    const amount = (card?.offsetWidth ?? 220) + CARD_GAP;
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <section className="mt-12 bg-white py-12 dark:bg-bg md:mt-16 md:py-16">
      <Container>
        <div className="mb-14 md:mb-16">
          <div data-about-reveal className="mx-auto mb-8 max-w-[640px] text-center">
            <span className="inline-flex rounded-full border border-[#D4AF37]/35 bg-surface px-3.5 py-1 text-[11px] font-extrabold tracking-[0.16em] text-[#8a6d1f] uppercase shadow-sm dark:text-[#E8D59A]">
              People love the VYBZ
            </span>
            <h2 className="mt-4 text-[28px] font-extrabold tracking-tight text-text md:text-[36px]">
              Why people book on VYBZ
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-text-secondary md:text-[15px]">
              Clear booking flows and city-first listings for movies, events, activities
              and play — all in one VYBZ account.
            </p>
          </div>

          <div
            data-about-stagger
            className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[minmax(220px,1fr)_minmax(220px,1fr)] lg:gap-5"
          >
            <article
              data-about-item
              className="flex flex-col overflow-hidden rounded-[28px] bg-surface shadow-[0_18px_50px_-28px_rgba(15,15,20,0.45)] ring-1 ring-[#D4AF37]/15 lg:col-span-4 lg:row-span-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden lg:min-h-0 lg:flex-1 lg:aspect-auto">
                <Image
                  src="/images/about/lux-love-bowling.jpg"
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-col p-6 md:p-7">
                <p className="text-[15px] leading-relaxed text-text-secondary md:text-[16px]">
                  Book showtimes, event passes and hourly play slots on VYBZ — your
                  tickets stay under Profile with a ready QR.
                </p>
                <Link
                  href="/movies"
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#111] px-5 py-2.5 text-[13px] font-extrabold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-[#111]"
                >
                  Explore plans
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            <article
              data-about-item
              className="relative min-h-[220px] overflow-hidden rounded-[28px] shadow-[0_18px_50px_-28px_rgba(15,15,20,0.45)] lg:col-span-5"
            >
              <Image
                src="/images/about/vybe-friends-event.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="max-w-[22ch] text-[22px] leading-snug font-extrabold text-white md:text-[26px]">
                  Trusted by{" "}
                  <span className="font-[family-name:var(--font-fraunces)] font-semibold italic">
                    VYBZ users across India.
                  </span>
                </p>
              </div>
            </article>

            <article
              data-about-item
              className="relative min-h-[220px] overflow-hidden rounded-[28px] shadow-[0_18px_50px_-28px_rgba(15,15,20,0.45)] lg:col-span-3"
            >
              <Image
                src="/images/about/lux-love-court.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/35 to-transparent" />
              <div className="relative flex h-full min-h-[220px] flex-col justify-end p-5 text-white md:p-6">
                <p className="text-[42px] leading-none font-extrabold md:text-[48px]">4×</p>
                <p className="mt-2 text-[13px] leading-snug font-semibold text-white/80">
                  categories in one booking home — movies, events, activities & play
                </p>
              </div>
            </article>

            <article
              data-about-item
              className="flex min-h-[220px] items-end rounded-[28px] bg-surface p-6 shadow-[0_18px_50px_-28px_rgba(15,15,20,0.45)] ring-1 ring-[#D4AF37]/15 md:p-8 lg:col-span-5"
            >
              <p className="max-w-[28ch] text-[22px] leading-snug font-extrabold tracking-tight text-text md:text-[26px]">
                Turns browsing into{" "}
                <span className="font-[family-name:var(--font-fraunces)] font-semibold text-accent italic">
                  confirmed VYBZ tickets
                </span>{" "}
                for movies, events, activities and play.
              </p>
            </article>

            <article
              data-about-item
              className="relative min-h-[240px] overflow-hidden rounded-[28px] shadow-[0_18px_50px_-28px_rgba(15,15,20,0.45)] lg:col-span-3"
            >
              <Image
                src="/images/about/vybe-booking-desk.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
            </article>
          </div>
        </div>

        <div data-about-reveal>
          <div className="mx-auto mb-8 max-w-[640px] text-center">
            <span className="inline-flex rounded-full border border-[#D4AF37]/35 bg-surface px-3.5 py-1 text-[11px] font-extrabold tracking-[0.16em] text-[#8a6d1f] uppercase shadow-sm dark:text-[#E8D59A]">
              Testimonials
            </span>
            <h2 className="mt-4 text-[28px] font-extrabold tracking-tight text-text md:text-[36px]">
              What VYBZ users say
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-text-secondary md:text-[15px]">
              Real feedback from people booking movies, events, activities and play on
              VYBZ.
            </p>
          </div>

          <div
            ref={scrollerRef}
            className="hide-scrollbar flex snap-x snap-mandatory scroll-smooth overflow-x-auto pb-3"
            style={{ gap: CARD_GAP }}
          >
            {testimonials.map((item) => {
              const active = activeName === item.name;
              return (
                <article
                  key={item.name}
                  data-love-card={item.name}
                  className={`relative w-[min(72vw,220px)] shrink-0 snap-center overflow-hidden rounded-[20px] transition-all duration-300 sm:w-[240px] md:w-[260px] ${
                    active
                      ? "opacity-100 shadow-[0_16px_36px_rgba(0,0,0,0.16)] ring-2 ring-white dark:ring-white/20"
                      : "opacity-75 grayscale-[40%] hover:opacity-95 hover:grayscale-0"
                  }`}
                >
                  <div className="relative aspect-[3/4] bg-surface-muted">
                    <Image
                      src={item.cover}
                      alt=""
                      fill
                      className={`object-cover transition-transform duration-500 ${
                        active ? "scale-105" : "scale-100"
                      }`}
                      sizes="(max-width: 640px) 72vw, 260px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/70" />

                    <div className="absolute inset-x-0 top-0 p-4 md:p-5">
                      <p className="text-[10px] font-bold tracking-[0.14em] text-white/75 uppercase">
                        {item.category}
                      </p>
                      <p className="mt-2 font-[family-name:var(--font-fraunces)] text-[15px] leading-snug text-white md:text-[16px]">
                        “{item.quote}”
                      </p>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 md:p-4">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-extrabold text-white">
                          {item.name}
                        </p>
                        <p className="truncate text-[11px] text-white/70">{item.role}</p>
                      </div>
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-full border-2 border-white/90 bg-white shadow-md">
                        <Image
                          src={item.avatar}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous testimonials"
              className="grid size-10 place-items-center rounded-full border border-border bg-surface text-text transition-colors hover:border-accent/40"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next testimonials"
              className="grid size-10 place-items-center rounded-full border border-border bg-surface text-text transition-colors hover:border-accent/40"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
