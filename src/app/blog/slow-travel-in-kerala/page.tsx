import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SlowTravelView from "./SlowTravelView";
import { getPublicWebsiteContent } from "@/lib/contentService";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { generateArticleSchema, generateFAQSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

const PAGE_PATH = "/blog/slow-travel-in-kerala";
const FEATURED_IMAGE_PATH =
  "/images/POSTERS/kerala-slow-travel-new-year-2027.webp";
const OG_IMAGE_PATH =
  "/images/POSTERS/kerala-slow-travel-new-year-2027-og.jpg";
const FEATURED_IMAGE_ALT =
  "Journeys by Jibu Thomas wishes you a blessed 2027. An aircraft window frames a coastal sunrise above a blue suitcase and a sunhat.";

const ARTICLE_TITLE =
  "“Let’s Stay a Little Longer” — Discover the art of slow travel in Kerala in 2027";
const SEARCH_TITLE = "Slow Travel in Kerala in 2027 – Two 7-Day Itineraries";
const META_DESCRIPTION =
  "Plan a relaxed week in Kerala with Jibu Thomas. Compare Wayanad and Kozhikode with Munnar and Alleppey, with tips on stays, boat trips and family travel.";

export const metadata: Metadata = {
  title: SEARCH_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "slow travel",
    "Slow Travel in Kerala in 2027",
    "Wayanad",
    "Kozhikode",
    "Munnar",
    "Alleppey",
    "family holidays",
    "Kerala travel guides",
    "Two 7-Day Itineraries Kerala",
    "Journeys by Jibu Thomas",
  ],
  alternates: {
    canonical: PAGE_PATH,
  },
  authors: [{ name: "Jibu Thomas", url: `${SITE_URL}/about` }],
  openGraph: {
    title: ARTICLE_TITLE,
    description: META_DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
    siteName: "Journeys by Jibu Thomas",
    type: "article",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    publishedTime: "2027-01-01T08:00:00+05:30",
    authors: ["Jibu Thomas"],
    images: [
      {
        url: `${SITE_URL}${OG_IMAGE_PATH}`,
        secureUrl: `${SITE_URL}${OG_IMAGE_PATH}`,
        width: 1200,
        height: 675,
        type: "image/jpeg",
        alt: FEATURED_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE_TITLE,
    description: META_DESCRIPTION,
    images: [`${SITE_URL}${OG_IMAGE_PATH}`],
  },
};

const SLOW_TRAVEL_FAQS = [
  {
    question: "Can I visit Wayanad, Munnar and Alleppey in a week?",
    answer:
      "You could, though the drive between Wayanad and Munnar would take up much of a day. With a week, I’d choose one hill destination. If you have your heart set on all three places, I’d extend the trip and set aside a day for that drive.",
  },
  {
    question: "What if I have only four days?",
    answer:
      "Spend all three nights in one place. From Kozhikode, I’d choose Wayanad. Use the first and last days for the drives, plan one farm visit on the second day and keep the third for whatever takes your fancy once you’re there.",
  },
  {
    question: "How should I plan for children and older parents?",
    answer:
      "Start with the walk from the car to the room. Ask about steps, the slope of the path and how close the dining room is. For a boat trip, check how everyone will board and where the nearest toilet is. These little details can make a bigger difference than an extra sightseeing stop.",
  },
  {
    question: "How does a private chauffeur help?",
    answer:
      "A private car makes it easier to leave after breakfast, stop when someone needs a break or return early for a child’s nap. I plan the day with your chauffeur in advance, allowing time for breaks around boat departures and guided visits.",
  },
];

export default async function SlowTravelInKeralaPage() {
  const content = await getPublicWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const liveDestinations = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d: any) => isPubliclyPublished(d));

  const targetDestIds = ["wayanad", "kozhikode", "munnar", "alleppey"];
  const relatedDestinations = targetDestIds
    .map((id) => liveDestinations.find((d: any) => d.id === id))
    .filter(Boolean)
    .map((d: any) => ({
      id: String(d.id),
      name: String(d.name),
      state: String(d.state || "Kerala"),
      region: d.region ? String(d.region) : undefined,
    }));

  const liveJourneys = (
    content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS
  ).filter((j: any) => isPubliclyPublished(j));

  const targetJourneyIds = [
    "kerala-discovery",
    "family-holidays",
    "malabar-north-kerala",
    "romantic-escapes",
  ];
  const relatedJourneys = targetJourneyIds
    .map((id) => liveJourneys.find((j: any) => j.id === id))
    .filter(Boolean)
    .map((j: any) => ({
      id: String(j.id),
      title: String(j.title),
      duration: String(j.duration || ""),
      route: Array.isArray(j.route)
        ? j.route.join(" – ")
        : String(j.route || ""),
    }));

  const whatsAppHref = buildWhatsAppUrl(
    contact,
    "Hello Jibu, I read “Let’s Stay a Little Longer” and would like help planning a relaxed Kerala itinerary in 2027."
  );

  const articleSchema = generateArticleSchema({
    id: "slow-travel-in-kerala",
    title: ARTICLE_TITLE,
    summary: META_DESCRIPTION,
    image: FEATURED_IMAGE_PATH,
    date: "2027-01-01",
  });

  const faqSchema = generateFAQSchema(SLOW_TRAVEL_FAQS);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Kerala Travel Journal", path: "/journal" },
    { name: "Slow Travel in Kerala in 2027", path: PAGE_PATH },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
        <Navbar />

        <SlowTravelView
          featuredImage={FEATURED_IMAGE_PATH}
          featuredImageAlt={FEATURED_IMAGE_ALT}
          whatsAppHref={whatsAppHref}
          relatedDestinations={relatedDestinations}
          relatedJourneys={relatedJourneys}
        />

        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
