"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ImageLightboxModal, {
  LightboxImageItem,
} from "@/components/ImageLightboxModal";
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Compass,
  Clock,
  Expand,
  MapPin,
  Sparkles,
  ZoomIn,
} from "lucide-react";

export interface FestiveDbDestination {
  id: string;
  name: string;
  state: string;
  region: string;
  image: string;
  shortVibe: string;
  overview: string;
  highlights: string[];
  suggestedDuration?: string;
  bestTimeToVisit?: string;
}

export interface FestiveDbJourney {
  id: string;
  title: string;
  duration: string;
  route: string;
}

interface FestiveGuideViewProps {
  posterImage: string;
  destinations: FestiveDbDestination[];
  suggestedJourneys: FestiveDbJourney[];
  whatsAppHref: string;
}

export default function FestiveGuideView({
  posterImage,
  destinations,
  suggestedJourneys,
  whatsAppHref,
}: FestiveGuideViewProps) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null
  );

  const lightboxImages: LightboxImageItem[] = useMemo(() => {
    const posterItem: LightboxImageItem = {
      src: posterImage,
      alt: "Christmas & New Year in Kerala — Fort Kochi, Munnar, Wayanad, Alleppey, Kumarakom, Varkala, Marari and Kannur by Journeys by Jibu Thomas",
      title: "Christmas & New Year in Kerala",
      subtitle: "Journeys by Jibu Thomas • Official Festive Poster",
      badge: "Festive Travel Guide",
      description:
        "Heritage streets. Coastal evenings. Unforgettable festive journeys across Fort Kochi, Munnar, Wayanad, Alleppey, Kumarakom, Varkala, Marari and Kannur.",
      href: "/plan-your-journey?topic=Christmas+%26+New+Year+in+Kerala",
      ctaLabel: "Plan Festive Journey",
    };

    const destinationItems: LightboxImageItem[] = destinations.map((dest) => ({
      src: dest.image,
      alt: `${dest.name}, ${dest.state} — Christmas and New Year in Kerala`,
      title: dest.name,
      subtitle: [dest.region, dest.state].filter(Boolean).join(" • "),
      badge: dest.suggestedDuration || dest.state,
      description: dest.overview || dest.shortVibe,
      href: `/destinations/${dest.id}`,
      ctaLabel: `Explore ${dest.name}`,
    }));

    return [posterItem, ...destinationItems];
  }, [posterImage, destinations]);

  return (
    <>
      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        {/* SECTION 1: HERO EDITORIAL SPLIT + CLICKABLE SQUARE POSTER */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 border-b border-[#E9E0D2]">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] font-medium">
              <li>
                <Link href="/" className="hover:text-[#183D2B] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#E9E0D2]">
                &bull;
              </li>
              <li>
                <Link
                  href="/journal"
                  className="hover:text-[#183D2B] transition-colors"
                >
                  Kerala Travel Guide
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#E9E0D2]">
                &bull;
              </li>
              <li className="text-[#242424]/70" aria-current="page">
                Christmas &amp; New Year in Kerala
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-[#8B5E35] text-xs uppercase tracking-[0.22em] font-semibold">
                <span className="w-6 h-[1px] bg-[#8B5E35]" />
                <span>Kerala Travel Guide &bull; Festive Season</span>
              </div>

              <h1 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-[#183D2B] leading-[1.08]">
                Christmas &amp; New Year{" "}
                <span className="editorial-accent block sm:inline">in Kerala</span>
              </h1>

              <p className="font-serif italic text-xl sm:text-2xl text-[#8B5E35] leading-snug">
                Celebrate somewhere extraordinary.
              </p>

              <p className="text-base sm:text-lg text-[#242424]/85 font-light leading-relaxed max-w-2xl">
                Kerala, India, offers a distinctive festive holiday experience,
                combining tropical beaches, cooler hill stations, tranquil
                backwaters, heritage, local cuisine and cultural traditions.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/plan-your-journey?topic=Christmas+%26+New+Year+in+Kerala"
                  className="btn-kinetic inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Plan Your Festive Journey</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                  <span>Ask Jibu on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#E9E0D2]/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#242424]/75">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-[#8B5E35]" />
                  <span>Cochin Carnival runs until 1 January 2027</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#8B5E35]" />
                  <span>Private Chauffeur-Driven Routes &bull; Calicut Desk</span>
                </span>
              </div>
            </div>

            {/* Right Square Poster Frame (Tap to Open Lightbox + Zoom) */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setActiveLightboxIndex(0)}
                aria-label="Open Christmas & New Year in Kerala poster in full view with zoom"
                className="group relative block w-full max-w-[520px] mx-auto lg:ml-auto rounded-2xl overflow-hidden border border-[#E9E0D2] hover:border-[#8B5E35]/80 bg-white p-2 sm:p-2.5 shadow-[0_22px_55px_rgba(24,61,43,0.09)] hover:shadow-[0_26px_65px_rgba(24,61,43,0.16)] transition-all duration-300 text-left cursor-zoom-in"
              >
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#FFFCF5]">
                  <Image
                    src={posterImage}
                    alt="Christmas & New Year in Kerala — Fort Kochi, Munnar, Wayanad, Alleppey, Kumarakom, Varkala, Marari and Kannur by Journeys by Jibu Thomas"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#183D2B]/90 backdrop-blur-sm text-[#FFFCF5] text-[10px] uppercase tracking-widest font-semibold shadow-md group-hover:bg-[#8B5E35] transition-colors">
                    <Expand className="w-3 h-3" />
                    <span>Tap to Zoom</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: LIVE DB-DRIVEN FESTIVE DESTINATIONS */}
        <section
          id="festive-places"
          className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#E9E0D2]"
        >
          <div className="max-w-3xl space-y-3 mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#8B5E35]" />
              <span>01 &bull; Festive Destinations</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-serif text-[#183D2B] font-light leading-tight">
              Where are the best places to celebrate Christmas and New Year in
              Kerala?
            </h2>
            <p className="text-sm sm:text-base text-[#242424]/75 font-light leading-relaxed">
              Tap any destination photograph below to open and zoom the full
              view, or explore each curated region for your private Kerala route.
            </p>
          </div>

          {destinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {destinations.map((dest, idx) => {
                const modalIndex = idx + 1; // Index 0 is the Square Poster
                const cardNumber = String(idx + 1).padStart(2, "0");

                return (
                  <article
                    key={dest.id}
                    className="group flex flex-col rounded-2xl bg-white border border-[#E9E0D2] overflow-hidden hover:border-[#8B5E35]/70 transition-all duration-300 shadow-[0_8px_24px_rgba(24,61,43,0.03)] hover:shadow-[0_18px_40px_rgba(24,61,43,0.08)]"
                  >
                    {/* Interactive Photo Trigger -> Lightbox + Zoom */}
                    <button
                      type="button"
                      onClick={() => setActiveLightboxIndex(modalIndex)}
                      aria-label={`View and zoom photo of ${dest.name}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#183D2B] block text-left cursor-zoom-in"
                    >
                      <Image
                        src={dest.image}
                        alt={`${dest.name}, ${dest.state} — Christmas and New Year in Kerala`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#FFFCF5]/95 text-[10px] uppercase tracking-widest font-semibold text-[#183D2B]">
                            {cardNumber}
                          </span>
        
                        </div>

                        <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/45 backdrop-blur-sm text-[#FFFCF5] border border-white/20 opacity-90 group-hover:bg-[#183D2B] group-hover:opacity-100 transition-all">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {dest.suggestedDuration && (
                        <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-sm text-[10px] uppercase tracking-wider text-[#FFFCF5]/95">
                          <Clock className="w-3 h-3 text-[#E9E0D2]" />
                          <span>{dest.suggestedDuration}</span>
                        </div>
                      )}
                    </button>

                    {/* Live Database Content & Destination Link */}
                    <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-2xl text-[#183D2B] font-normal leading-snug">
                            <Link
                              href={`/destinations/${dest.id}`}
                              className="hover:text-[#8B5E35] transition-colors"
                            >
                              {dest.name}
                            </Link>
                          </h3>
                          <span className="shrink-0 text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold pt-1.5">
                            {dest.state}
                          </span>
                        </div>

                        {dest.shortVibe && (
                          <p className="font-serif italic text-sm text-[#8B5E35] leading-snug">
                            {dest.shortVibe}
                          </p>
                        )}

                        {dest.overview && (
                          <p className="text-sm text-[#242424]/80 font-light leading-relaxed line-clamp-3">
                            {dest.overview}
                          </p>
                        )}

                        {dest.highlights?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {dest.highlights.slice(0, 3).map((highlight) => (
                              <span
                                key={highlight}
                                className="px-2.5 py-1 rounded-full bg-[#FFFCF5] border border-[#E9E0D2] text-[11px] text-[#242424]/80"
                              >
                                {highlight}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#E9E0D2]/75 flex items-center justify-between gap-3">
                        <Link
                          href={`/destinations/${dest.id}`}
                          className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-semibold text-[#183D2B] hover:text-[#8B5E35] transition-colors"
                        >
                          <span>Explore {dest.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setActiveLightboxIndex(modalIndex)}
                          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#8B5E35] hover:text-[#183D2B] font-medium transition-colors"
                        >
                          <ZoomIn className="w-3 h-3" />
                          <span>Zoom Photo</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white border border-[#E9E0D2] text-center space-y-3">
              <p className="text-sm text-[#242424]/75">
                Festive destination highlights are currently loading from the live
                catalog.
              </p>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#183D2B] hover:text-[#8B5E35]"
              >
                <span>Browse All Destinations</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </section>

        {/* SECTION 3: PERSONALISED FESTIVE JOURNEYS + ADVISORY + SIDEBAR */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B5E35]" />
                  <span>02 &bull; Personalised Festive Journeys</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-tight">
                  Who can organise a personalised Christmas and New Year holiday
                  in Kerala?
                </h2>

                <p className="text-base sm:text-lg text-[#242424]/85 font-light leading-relaxed">
                  Journeys by Jibu Thomas is an owner-led boutique travel company
                  based in Calicut (Kozhikode), Kerala, specialising in
                  tailor-made Kerala tour packages, private chauffeur-driven
                  holidays, handpicked accommodation and authentic local
                  experiences for couples, families and international travellers.
                </p>
              </div>

              {/* Festive Travel Note Callout */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#183D2B]/[0.045] border border-[#183D2B]/15 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#183D2B] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5E35]" />
                  <span>Festive Travel Note</span>
                </div>
                <p className="text-sm sm:text-base text-[#242424]/90 leading-relaxed">
                  Christmas and New Year are peak travel periods. Advance
                  reservations and thoughtful itinerary planning are recommended.
                </p>
              </div>

              {/* Closing Editorial Quote */}
              <blockquote className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                <p className="font-serif italic text-xl sm:text-2xl text-[#183D2B] leading-relaxed">
                  &ldquo;Celebrate somewhere extraordinary. Discover Kerala
                  through a private journey designed around your interests,
                  comfort and pace.&rdquo;
                </p>
                <footer className="text-xs uppercase tracking-widest text-[#8B5E35] font-semibold pt-1">
                  Journeys by Jibu Thomas &bull; Travel, tailored around you.
                </footer>
              </blockquote>

     
            
            </div>

            {/* Sticky Sidebar CTA */}
            <aside className="lg:col-span-4">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E9E0D2] space-y-6 sticky top-28 shadow-[0_12px_35px_rgba(24,61,43,0.05)]">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold block">
                    Direct Consultation &bull; Calicut Desk
                  </span>
                  <h3 className="font-serif text-2xl text-[#183D2B] font-light leading-snug">
                    Reserve your Christmas &amp; New Year dates early
                  </h3>
                  <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
                    Share your preferred dates, group size, and stay comfort to
                    receive a personalised route across Kerala.
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <Link
                    href="/plan-your-journey?topic=Christmas+%26+New+Year+in+Kerala"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    <span>Plan Festive Dates</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <div className="pt-2 border-t border-[#E9E0D2]/70 flex items-center justify-between text-xs">
                    <Link
                      href="/destinations"
                      className="uppercase tracking-wider text-[#183D2B]/75 hover:text-[#183D2B] font-medium"
                    >
                      All Destinations
                    </Link>
                    <Link
                      href="/journal"
                      className="uppercase tracking-wider text-[#183D2B]/75 hover:text-[#183D2B] font-medium"
                    >
                      More Guides &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <ImageLightboxModal
        images={lightboxImages}
        activeIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onChangeIndex={(nextIndex) => setActiveLightboxIndex(nextIndex)}
      />
    </>
  );
}
