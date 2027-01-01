"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ImageLightboxModal, {
  LightboxImageItem,
} from "@/components/ImageLightboxModal";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  Expand,
  HelpCircle,
  MapPin,
  Sparkles,
} from "lucide-react";

export interface SlowTravelRelatedDestination {
  id: string;
  name: string;
  state: string;
  region?: string;
}

export interface SlowTravelRelatedJourney {
  id: string;
  title: string;
  duration: string;
  route: string;
}

interface SlowTravelViewProps {
  featuredImage: string;
  featuredImageAlt: string;
  whatsAppHref: string;
  relatedDestinations: SlowTravelRelatedDestination[];
  relatedJourneys: SlowTravelRelatedJourney[];
}

const GUIDE_SECTIONS = [
  { id: "where", label: "Where to stay" },
  { id: "routes", label: "Two 7-day routes" },
  { id: "questions", label: "Travel questions" },
  { id: "plan", label: "Plan your holiday" },
];

const SEVEN_DAY_ITINERARY = [
  {
    day: "Day 1",
    northern:
      "Arrive in Kozhikode in the morning and drive up to Wayanad. Settle in for three nights.",
    southern:
      "Arrive in Kochi in the morning and drive to Munnar. Settle in for three nights.",
  },
  {
    day: "Day 2",
    northern: "Spend the morning on a coffee or spice farm near Kalpetta.",
    southern:
      "Visit the Tea Museum. Keep the afternoon for your hillside stay.",
  },
  {
    day: "Day 3",
    northern:
      "Ask your host about a short local walk or enjoy a late breakfast and a quiet day.",
    southern: "Join a guided tea walk if arranged, or take the morning off.",
  },
  {
    day: "Day 4",
    northern:
      "Head back to Kozhikode for three nights. Go to the beach towards evening.",
    southern:
      "Allow the day for the drive to Alleppey. Settle into a waterside stay for three nights.",
  },
  {
    day: "Day 5",
    northern:
      "Spend a morning in Beypore, then take your time over a Malabar lunch.",
    southern:
      "Take a shikara through the canals. Come back ashore for lunch.",
  },
  {
    day: "Day 6",
    northern:
      "Browse the sweet shops on SM Street. Return to a favourite spot for your last evening.",
    southern: "coir-link",
  },
  {
    day: "Day 7",
    northern:
      "Leave for Kozhikode railway station or Calicut airport in good time.",
    southern: "Return to Kochi for an afternoon or evening departure.",
  },
];

export default function SlowTravelView({
  featuredImage,
  featuredImageAlt,
  whatsAppHref,
  relatedDestinations,
  relatedJourneys,
}: SlowTravelViewProps) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null
  );

  const lightboxImages: LightboxImageItem[] = useMemo(
    () => [
      {
        src: featuredImage,
        alt: featuredImageAlt,
        title: "“Let’s Stay a Little Longer” — Happy New Year 2027",
        subtitle: "Journeys by Jibu Thomas • Kerala Travel Journal",
        badge: "New Year 2027 Edition",
        description:
          "Discover the art of slow travel in Kerala in 2027 with two 7-day private itineraries across Wayanad & Kozhikode or Munnar & Alleppey.",
        href: "/plan-your-journey?topic=Slow+Travel+in+Kerala+in+2027",
        ctaLabel: "Plan a Slow Journey",
      },
    ],
    [featuredImage, featuredImageAlt]
  );

  return (
    <>
      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        <article
          itemScope
          itemType="https://schema.org/BlogPosting"
          className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16"
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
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
                  Kerala Travel Journal
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#E9E0D2]">
                &bull;
              </li>
              <li className="text-[#242424]/70" aria-current="page">
                Slow Travel in Kerala in 2027
              </li>
            </ol>
          </nav>

          {/* Editorial Hero Masthead */}
          <header className="max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.24em] text-[#8B5E35] font-semibold">
              <span className="w-8 h-[1px] bg-[#8B5E35]" />
              <span>Kerala Travel Journal &bull; Kerala Travel Guides</span>
              <span className="w-8 h-[1px] bg-[#8B5E35]" />
            </div>

            <h1
              itemProp="headline"
              className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-[#183D2B] leading-[1.08]"
            >
              &ldquo;Let&rsquo;s Stay a Little Longer&rdquo;
              <span className="editorial-accent block text-2xl sm:text-3xl lg:text-4xl mt-3">
                Discover the art of slow travel in Kerala in 2027
              </span>
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#242424]/70 pt-2">
              <span
                itemProp="author"
                itemScope
                itemType="https://schema.org/Person"
                className="font-semibold text-[#183D2B]"
              >
                By <span itemProp="name">Jibu Thomas</span>
              </span>
              <span className="text-[#E9E0D2]">&bull;</span>
              <time itemProp="datePublished" dateTime="2027-01-01">
                1 January 2027
              </time>
              <span className="text-[#E9E0D2]">&bull;</span>
              <span className="inline-flex items-center gap-1.5 text-[#8B5E35] font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>6 min read</span>
              </span>
            </div>
          </header>

          {/* Clickable 16:9 Featured Greeting & Journal Visual (Tap to Zoom) */}
          <figure className="max-w-5xl mx-auto">
            <button
              type="button"
              onClick={() => setActiveLightboxIndex(0)}
              aria-label="Open Happy New Year 2027 featured artwork in full view with zoom"
              className="group relative block w-full rounded-2xl overflow-hidden border border-[#E9E0D2] hover:border-[#8B5E35]/80 bg-white p-2 sm:p-2.5 shadow-[0_22px_55px_rgba(24,61,43,0.09)] hover:shadow-[0_26px_65px_rgba(24,61,43,0.16)] transition-all duration-300 cursor-zoom-in"
            >
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#FFFCF5]">
                <Image
                  itemProp="image"
                  src={featuredImage}
                  alt={featuredImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#183D2B]/90 backdrop-blur-sm text-[#FFFCF5] text-[10px] uppercase tracking-widest font-semibold shadow-md group-hover:bg-[#8B5E35] transition-colors">
                  <Expand className="w-3 h-3" />
                  <span>Tap to Zoom</span>
                </span>
              </div>
            </button>
          </figure>

          {/* 2-Column Reading Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-2">
            {/* Sticky Sidebar: In This Guide + Direct Planning */}
            <aside className="lg:col-span-4 space-y-6 lg:order-2">
              <div className="sticky top-28 space-y-6">
                <nav
                  aria-label="In this guide"
                  className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-3"
                >
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#8B5E35] font-semibold block">
                    In This Guide
                  </span>
                  <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                    {GUIDE_SECTIONS.map((sec, idx) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2]/80 hover:border-[#8B5E35] text-xs font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors"
                      >
                        <span className="truncate">{sec.label}</span>
                        <span className="text-[10px] font-serif italic text-[#8B5E35]">
                          0{idx + 1}
                        </span>
                      </a>
                    ))}
                  </div>
                </nav>

                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E9E0D2] space-y-5 shadow-[0_12px_35px_rgba(24,61,43,0.05)]">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold block">
                      Direct Consultation &bull; Kozhikode Desk
                    </span>
                    <h2 className="font-serif text-2xl text-[#183D2B] font-light leading-snug">
                      What would you do with a free morning?
                    </h2>
                    <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
                      Tell me who&rsquo;s coming, your dates and where
                      you&rsquo;ll arrive. I&rsquo;ll help you plan a trip with
                      room to say, <em>&ldquo;Let&rsquo;s stay a little longer.&rdquo;</em>
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Link
                      href="/plan-your-journey?topic=Slow+Travel+in+Kerala+in+2027"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>Plan Your 2027 Holiday</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                      <span>WhatsApp Jibu Thomas</span>
                    </a>

                    <Link
                      href="/blog"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider text-[#183D2B]/75 hover:text-[#183D2B] font-medium"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>All Travel Stories</span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Editorial Body */}
            <div
              itemProp="articleBody"
              className="lg:col-span-8 lg:order-1 space-y-12 text-[#242424]/85 font-light leading-relaxed"
            >
              {/* Opening New Year Wish + Wayanad Story */}
              <div className="space-y-6">
                <blockquote className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E9E0D2] border-l-4 border-l-[#8B5E35]">
                  <p className="font-serif italic text-xl sm:text-2xl text-[#183D2B] leading-relaxed">
                    My New Year wish for you is a little more time. A second cup
                    of tea in the hills. A few more minutes by the water. A long
                    lunch with people you usually see on a screen.
                  </p>
                </blockquote>

                <div className="space-y-5 text-base sm:text-lg leading-relaxed">
                  <p>
                    One of the things I remember most about a family&rsquo;s
                    holiday in Wayanad last December is a waterfall they
                    didn&rsquo;t visit.
                  </p>
                  <p>
                    The children had loved their safari. Later in the trip, the
                    family decided they&rsquo;d like a day to rest. The
                    waterfall could wait. When they wrote to me afterwards, they
                    mentioned how much it meant to be able to take things at the
                    children&rsquo;s pace.
                  </p>
                  <p>
                    That&rsquo;s how I like to plan{" "}
                    <strong className="font-semibold text-[#183D2B]">
                      slow travel in Kerala
                    </strong>
                    . For a seven-day holiday, I&rsquo;d start with two places,
                    three nights in each and one main outing a day. Three nights
                    give you two full days between checking in and packing up.
                    You can give one morning to the place you&rsquo;ve come all
                    this way to see and decide what to do with the other over
                    breakfast.
                  </p>
                </div>
              </div>

              {/* SECTION 1: Where would you like to linger? */}
              <section
                id="where"
                className="pt-10 border-t border-[#E9E0D2] space-y-8 scroll-mt-28"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#8B5E35]" />
                    <span>01 &bull; Where to Stay</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-tight">
                    Where would you like to linger?
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed">
                    When someone asks me whether to choose Wayanad or Munnar, I
                    ask how they&rsquo;d spend a free morning. If they&rsquo;d
                    like to walk through coffee and pepper country, I suggest
                    Wayanad. Tea gardens followed by a few days on the
                    backwaters point me towards Munnar and Alleppey.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                    <h3 className="font-serif text-xl text-[#183D2B] font-normal">
                      Wayanad for a morning on a coffee farm
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed">
                      On a{" "}
                      <a
                        href="https://www.keralatourism.org/responsible-tourism/life-experience-trails-keralam/trails/wayanad"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4 hover:text-[#8B5E35]"
                      >
                        farm visit near Kalpetta
                      </a>
                      , look up as well as down. You may see pepper vines
                      climbing above the coffee bushes. Ask your host
                      what&rsquo;s in season and what goes into the coffee in
                      your cup. I&rsquo;d arrange the visit in advance and keep
                      lunchtime flexible. If your host offers you a second cup,
                      you&rsquo;ll have time to say yes.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                    <h3 className="font-serif text-xl text-[#183D2B] font-normal">
                      Kozhikode for the sea and a taste of Malabar
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed">
                      Kozhikode, also called Calicut, is my home base. I&rsquo;d
                      spend a morning in{" "}
                      <a
                        href="https://www.keralatourism.org/destination/beypore/318/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4 hover:text-[#8B5E35]"
                      >
                        Beypore
                      </a>{" "}
                      to explore the story of the <em>uru</em>, the large wooden
                      trading vessel built here. A boatyard is a working space,
                      so I check permission before including a visit. On another
                      day, leave room after lunch for a walk down{" "}
                      <a
                        href="https://www.keralatourism.org/malabar/mittayitheruvu/74"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4 hover:text-[#8B5E35]"
                      >
                        SM Street
                      </a>
                      . Choosing which Kozhikodan halwa to take home can take a
                      while.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                    <h3 className="font-serif text-xl text-[#183D2B] font-normal">
                      Munnar for a closer look at tea
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed">
                      In Munnar, I&rsquo;d give tea a whole morning. If
                      you&rsquo;re curious about how a leaf becomes the tea you
                      drink, start at the{" "}
                      <a
                        href="https://www.keralatourism.org/campaigns/kerala365/tea-trail-munnar-hills-kerala"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4 hover:text-[#8B5E35]"
                      >
                        Tea Museum
                      </a>
                      . If you&rsquo;d prefer to be outdoors, arrange a guided
                      walk on an estate that welcomes visitors. Before booking
                      a hill stay, ask how far it is from the particular walk
                      you want to do.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                    <h3 className="font-serif text-xl text-[#183D2B] font-normal">
                      Alleppey for a day on the backwaters
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed">
                      In Alappuzha, also known as Alleppey, my first question is
                      whether you&rsquo;d like to sleep on the water. If
                      you&rsquo;re looking forward to dinner on deck and waking
                      up on board, consider an overnight houseboat. If
                      you&rsquo;re curious about the{" "}
                      <a
                        href="https://www.keralatourism.org/faq/various-boating-experiences-including-canoeing-kayaking-boatrides"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4 hover:text-[#8B5E35]"
                      >
                        narrow canals
                      </a>
                      , I&rsquo;d stay ashore and take a morning shikara, a
                      smaller covered boat. Ask which waterways the boat will
                      follow before you decide.
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E9E0D2] space-y-2.5">
                  <h3 className="font-serif text-xl text-[#183D2B] font-normal">
                    Where will you spend the afternoon?
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed">
                    When I look at a photograph of a beautiful view, I want to
                    know where you can sit to enjoy it. Is that verandah outside
                    your room or across the property? If three generations are
                    travelling together, is there a table where everyone can sit
                    after dinner? These are the questions I&rsquo;d ask before
                    choosing a room.
                  </p>
                </div>
              </section>

              {/* SECTION 2: Two 7-Day Routes Comparison Table */}
              <section
                id="routes"
                className="pt-10 border-t border-[#E9E0D2] space-y-7 scroll-mt-28"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
                    <CalendarDays className="w-3.5 h-3.5 text-[#8B5E35]" />
                    <span>02 &bull; Two 7-Day Itineraries</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-tight">
                    Two ways to spend seven days in Kerala
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed">
                    Choose the northern route for coffee, coastal craft and
                    Malabar food. Choose the route from Kochi for tea gardens
                    and backwaters. Each gives you six nights, one change of
                    accommodation and the chance to unpack properly.
                  </p>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block rounded-2xl overflow-hidden border border-[#E9E0D2] bg-white shadow-[0_10px_30px_rgba(24,61,43,0.04)]">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-[#183D2B] text-[#FFFCF5]">
                        <th
                          scope="col"
                          className="w-24 py-4 px-5 text-xs uppercase tracking-widest font-semibold text-center"
                        >
                          Day
                        </th>
                        <th
                          scope="col"
                          className="py-4 px-6 font-serif text-lg font-normal"
                        >
                          Wayanad and Kozhikode
                        </th>
                        <th
                          scope="col"
                          className="py-4 px-6 font-serif text-lg font-normal"
                        >
                          Munnar and Alleppey
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9E0D2]">
                      {SEVEN_DAY_ITINERARY.map((row, index) => (
                        <tr
                          key={row.day}
                          className={
                            index % 2 === 1 ? "bg-[#FFFCF5]" : "bg-white"
                          }
                        >
                          <th
                            scope="row"
                            className="py-4 px-5 font-serif text-lg font-medium text-[#8B5E35] text-center align-top"
                          >
                            {row.day.replace("Day ", "")}
                          </th>
                          <td className="py-4 px-6 text-sm leading-relaxed align-top">
                            {row.northern}
                          </td>
                          <td className="py-4 px-6 text-sm leading-relaxed align-top">
                            {row.southern === "coir-link" ? (
                              <>
                                Arrange a{" "}
                                <a
                                  href="https://www.keralatourism.org/destination/cruise-canals-alappuzha/369/"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4 hover:text-[#8B5E35]"
                                >
                                  coir-making visit
                                </a>{" "}
                                to see how coconut fibre becomes rope, or enjoy
                                a free day.
                              </>
                            ) : (
                              row.southern
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="md:hidden space-y-4">
                  {SEVEN_DAY_ITINERARY.map((row) => (
                    <div
                      key={row.day}
                      className="rounded-2xl overflow-hidden border border-[#E9E0D2] bg-white"
                    >
                      <div className="px-4 py-2.5 bg-[#183D2B] text-[#FFFCF5] font-serif text-base">
                        {row.day}
                      </div>
                      <div className="divide-y divide-[#E9E0D2] text-sm">
                        <div className="p-4 space-y-1">
                          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#8B5E35] block">
                            Wayanad and Kozhikode
                          </span>
                          <p className="leading-relaxed">{row.northern}</p>
                        </div>
                        <div className="p-4 space-y-1 bg-[#FFFCF5]/60">
                          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#8B5E35] block">
                            Munnar and Alleppey
                          </span>
                          <p className="leading-relaxed">
                            {row.southern === "coir-link" ? (
                              <>
                                Arrange a{" "}
                                <a
                                  href="https://www.keralatourism.org/destination/cruise-canals-alappuzha/369/"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#183D2B] font-medium underline decoration-[#8B5E35]/60 underline-offset-4"
                                >
                                  coir-making visit
                                </a>{" "}
                                to see how coconut fibre becomes rope, or enjoy
                                a free day.
                              </>
                            ) : (
                              row.southern
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Practical Pacing Notes */}
                <div className="space-y-4">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#183D2B]/[0.045] border border-[#183D2B]/15 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#8B5E35] shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base text-[#242424]/90 leading-relaxed">
                      <strong className="font-semibold text-[#183D2B]">
                        Check your arrival and departure times first.
                      </strong>{" "}
                      Both routes assume a morning arrival. If you land late,
                      spend the first night near your arrival point. For an
                      early flight out of Kochi, move the sixth night closer to
                      the airport. I&rsquo;d make these changes before booking
                      any excursions.
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed px-1">
                    <strong className="font-semibold text-[#183D2B]">
                      Save the boat ride for day five.
                    </strong>{" "}
                    The drive from Munnar is much easier to enjoy when nobody is
                    watching the clock for a boat departure. Spend the first
                    night ashore. If you choose an overnight boat, count that as
                    one of your three nights in Alleppey.
                  </p>
                </div>
              </section>

              {/* SECTION 3: Questions about a slower Kerala holiday */}
              <section
                id="questions"
                className="pt-10 border-t border-[#E9E0D2] space-y-6 scroll-mt-28"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
                    <HelpCircle className="w-3.5 h-3.5 text-[#8B5E35]" />
                    <span>03 &bull; Travel Questions</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-tight">
                    Questions about a slower Kerala holiday
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-2.5">
                    <h3 className="font-serif text-lg sm:text-xl text-[#183D2B] font-normal">
                      Can I visit Wayanad, Munnar and Alleppey in a week?
                    </h3>
                    <p className="text-sm leading-relaxed">
                      You could, though the drive between Wayanad and Munnar
                      would take up much of a day. With a week, I&rsquo;d choose
                      one hill destination. If you have your heart set on all
                      three places, I&rsquo;d extend the trip and set aside a
                      day for that drive.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-2.5">
                    <h3 className="font-serif text-lg sm:text-xl text-[#183D2B] font-normal">
                      What if I have only four days?
                    </h3>
                    <p className="text-sm leading-relaxed">
                      Spend all three nights in one place. From Kozhikode,
                      I&rsquo;d choose Wayanad. Use the first and last days for
                      the drives, plan one farm visit on the second day and keep
                      the third for whatever takes your fancy once you&rsquo;re
                      there.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-2.5">
                    <h3 className="font-serif text-lg sm:text-xl text-[#183D2B] font-normal">
                      How should I plan for children and older parents?
                    </h3>
                    <p className="text-sm leading-relaxed">
                      Start with the walk from the car to the room. Ask about
                      steps, the slope of the path and how close the dining room
                      is. For a boat trip, check how everyone will board and
                      where the nearest toilet is. These little details can make
                      a bigger difference than an extra sightseeing stop.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-2.5">
                    <h3 className="font-serif text-lg sm:text-xl text-[#183D2B] font-normal">
                      How does a private chauffeur help?
                    </h3>
                    <p className="text-sm leading-relaxed">
                      A private car makes it easier to leave after breakfast,
                      stop when someone needs a break or return early for a
                      child&rsquo;s nap. I plan the day with your chauffeur in
                      advance, allowing time for breaks around boat departures
                      and guided visits.
                    </p>
                  </div>
                </div>
              </section>

              {/* SECTION 4: Closing Personal Invitation + Related Site Links */}
              <section
                id="plan"
                className="pt-10 border-t border-[#E9E0D2] space-y-8 scroll-mt-28"
              >
                <div className="p-7 sm:p-9 rounded-2xl bg-white border border-[#E9E0D2] space-y-5 shadow-[0_12px_35px_rgba(24,61,43,0.04)]">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#8B5E35] font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#8B5E35]" />
                    <span>04 &bull; Plan Your Holiday</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-tight">
                    What would you do with a free morning?
                  </h2>

                  <p className="text-base sm:text-lg leading-relaxed">
                    That&rsquo;s the first thing I&rsquo;d love to know about
                    your holiday. Tell me who&rsquo;s coming, your dates and
                    where you&rsquo;ll arrive. I&rsquo;ll help you plan a trip
                    with room to say, <em>&ldquo;Let&rsquo;s stay a little longer.&rdquo;</em>
                  </p>

                  <p className="text-base leading-relaxed">
                    I&rsquo;m Jibu Thomas, based in Kozhikode. Through Journeys
                    by Jibu Thomas, I plan private, chauffeur-driven holidays
                    across Kerala and South India.
                  </p>

                  <p className="font-serif italic text-xl sm:text-2xl text-[#183D2B] pt-1">
                    Wishing you and your loved ones a happy and blessed New Year.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-kinetic inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                      <span>WhatsApp Jibu Thomas on +91 98470 30110</span>
                    </a>

                    <Link
                      href="/plan-your-journey?topic=Slow+Travel+in+Kerala+in+2027"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>Start Custom Inquiry</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Live Website Destinations & Journeys Cross-Links */}
                {relatedDestinations.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl text-[#183D2B] font-light">
                      Destinations Featured in These Two Routes
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedDestinations.map((d) => (
                        <Link
                          key={d.id}
                          href={`/destinations/${d.id}`}
                          className="p-4 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block truncate">
                              {d.region || d.state}
                            </span>
                            <p className="font-serif text-lg text-[#183D2B] truncate">
                              {d.name}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {relatedJourneys.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl text-[#183D2B] font-light flex items-center gap-2">
                      <Compass className="w-5 h-5 text-[#8B5E35]" />
                      <span>Matching Private Journeys</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedJourneys.map((j) => (
                        <Link
                          key={j.id}
                          href={`/journeys/${j.id}`}
                          className="p-4 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block">
                              {j.duration}
                            </span>
                            <p className="font-serif text-lg text-[#183D2B] truncate">
                              {j.title}
                            </p>
                            <p className="text-[11px] text-[#242424]/65 truncate mt-0.5">
                              {j.route}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </article>
      </main>

      <ImageLightboxModal
        images={lightboxImages}
        activeIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setActiveLightboxIndex(nextIdx)}
      />
    </>
  );
}
