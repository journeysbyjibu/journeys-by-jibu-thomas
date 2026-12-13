import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FestiveGuideView, {
  FestiveDbDestination,
  FestiveDbJourney,
} from "./FestiveGuideView";
import { connectToDatabase } from "@/lib/db";
import { seedInitialDataIfEmpty } from "@/lib/seedDatabase";
import { DestinationModel } from "@/models/Destination";
import { JourneyModel } from "@/models/Journey";
import { ContactInfoModel } from "@/models/ContactInfo";
import {
  applyNumberedSectionImages,
  getPublicWebsiteContent,
} from "@/lib/contentService";
import { INITIAL_DESTINATIONS, INITIAL_JOURNEYS } from "@/lib/seedData";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
  sanitizeContactDocument,
} from "@/lib/businessConfig";
import { generateFAQSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const PAGE_PATH = "/kerala-travel-guide/christmas-new-year-in-kerala";
const POSTER_IMAGE_PATH =
  "/images/POSTERS/christmas-new-year-kerala-journeys-by-jibu-thomas.png";

const FESTIVE_DESTINATION_IDS = [
  "fort-kochi",
  "munnar",
  "wayanad",
  "alleppey",
  "kumarakom",
  "varkala",
  "marari",
  "marari-beach",
  "kannur",
  "kasaragod-bekal",
  "kasaragod",
];

const FEATURED_JOURNEY_IDS = [
  "kerala-discovery",
  "romantic-escapes",
  "family-holidays",
  "malabar-north-kerala",
];

export const metadata: Metadata = {
  title: "Christmas & New Year in Kerala | Festive Travel Guide",
  description:
    "Discover the best places to celebrate Christmas and New Year in Kerala — Fort Kochi, Munnar, Wayanad, Alleppey, Kumarakom, Varkala, Marari, Kannur & Kasaragod — with private journeys by Jibu Thomas.",
  keywords: [
    "Christmas and New Year in Kerala",
    "Christmas in Fort Kochi Cochin Carnival",
    "New Year holiday in Kerala",
    "Festive Kerala private tour",
    "Munnar Wayanad Alleppey Christmas tour",
    "Journeys by Jibu Thomas Kerala guide",
  ],
  alternates: {
    canonical: PAGE_PATH,
  },
  authors: [{ name: "Jibu Thomas", url: `${SITE_URL}/about` }],
  openGraph: {
    title: "Christmas & New Year in Kerala | Journeys by Jibu Thomas",
    description:
      "Celebrate somewhere extraordinary. Explore Fort Kochi, Munnar, Wayanad, Alleppey, Kumarakom, Varkala, Marari, Kannur & Kasaragod on a private chauffeur-driven Kerala journey.",
    url: `${SITE_URL}${PAGE_PATH}`,
    type: "article",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    publishedTime: "2026-12-13T09:00:00+05:30",
    authors: ["Jibu Thomas"],
    images: [
      {
        url: `${SITE_URL}${POSTER_IMAGE_PATH}`,
        width: 1254,
        height: 1254,
        alt: "Christmas & New Year in Kerala — Journeys by Jibu Thomas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christmas & New Year in Kerala | Journeys by Jibu Thomas",
    description:
      "Where to celebrate Christmas and New Year in Kerala — private tailor-made festive journeys by Jibu Thomas.",
    images: [`${SITE_URL}${POSTER_IMAGE_PATH}`],
  },
};

const FESTIVE_FAQS = [
  {
    question:
      "Where are the best places to celebrate Christmas and New Year in Kerala?",
    answer:
      "Kerala offers tropical beaches, cooler hill stations, tranquil backwaters, heritage and cultural traditions. Top places include Fort Kochi (Christmas celebrations, heritage streets and the Cochin Carnival running until 1 January 2027), Munnar (tea plantations, cool winter mornings and romantic retreats), Wayanad (coffee estates, forest landscapes and boutique nature stays), Alleppey (Alappuzha) and Kumarakom (private houseboats and backwater retreats), Varkala and Marari (tropical beaches and coastal relaxation), and Kannur and Kasaragod (Theyyam rituals and North Malabar culture).",
  },
  {
    question:
      "Who can organise a personalised Christmas and New Year holiday in Kerala?",
    answer:
      "Journeys by Jibu Thomas is an owner-led boutique travel company based in Calicut (Kozhikode), Kerala, specialising in tailor-made Kerala tour packages, private chauffeur-driven holidays, handpicked accommodation and authentic local experiences for couples, families and international travellers. Since Christmas and New Year are peak travel periods, advance reservations and thoughtful itinerary planning are recommended.",
  },
];

function getDestinationOrderIndex(doc: any): number {
  const id = String(doc?.id || "").toLowerCase();
  const directIndex = FESTIVE_DESTINATION_IDS.indexOf(id);
  if (directIndex !== -1) return directIndex;

  const name = String(doc?.name || "").toLowerCase();
  if (name.includes("kochi")) return 0;
  if (name.includes("munnar")) return 1;
  if (name.includes("wayanad")) return 2;
  if (name.includes("alleppey") || name.includes("alappuzha")) return 3;
  if (name.includes("kumarakom")) return 4;
  if (name.includes("varkala")) return 5;
  if (name.includes("marari")) return 6;
  if (name.includes("kannur")) return 8;
  if (name.includes("kasaragod") || name.includes("bekal")) return 9;
  return 999;
}

function serializeDestination(doc: any): FestiveDbDestination {
  return {
    id: String(doc?.id || ""),
    name: String(doc?.name || ""),
    state: String(doc?.state || "Kerala"),
    region: String(doc?.region || ""),
    image: String(doc?.image || ""),
    shortVibe: String(doc?.shortVibe || ""),
    overview: String(doc?.overview || ""),
    highlights: Array.isArray(doc?.highlights)
      ? doc.highlights.map((h: any) => String(h))
      : [],
    suggestedDuration: doc?.suggestedDuration
      ? String(doc.suggestedDuration)
      : undefined,
    bestTimeToVisit: doc?.bestTimeToVisit
      ? String(doc.bestTimeToVisit)
      : undefined,
  };
}

function serializeJourney(doc: any): FestiveDbJourney {
  return {
    id: String(doc?.id || ""),
    title: String(doc?.title || ""),
    duration: String(doc?.duration || ""),
    route: String(doc?.route || ""),
  };
}

async function loadLiveFestiveGuideData(): Promise<{
  destinations: FestiveDbDestination[];
  suggestedJourneys: FestiveDbJourney[];
  whatsAppHref: string;
}> {
  let rawDestinations: any[] = [];
  let rawJourneys: any[] = [];
  let rawContactInfo: any = null;

  const db = await connectToDatabase();

  if (db) {
    await seedInitialDataIfEmpty().catch(() => {});

    const [destDocs, journeyDocs, contactDoc] = await Promise.all([
      DestinationModel.find({
        status: { $ne: "draft" },
        $or: [
          { id: { $in: FESTIVE_DESTINATION_IDS } },
          {
            name: {
              $regex:
                /fort kochi|munnar|wayanad|alleppey|alappuzha|kumarakom|varkala|marari|kannur|kasaragod|bekal/i,
            },
          },
        ],
      })
        .sort({ order: 1 })
        .lean(),
      JourneyModel.find({
        status: { $ne: "draft" },
        id: { $in: FEATURED_JOURNEY_IDS },
      })
        .sort({ order: 1 })
        .lean(),
      ContactInfoModel.findOne().lean(),
    ]);

    rawDestinations = applyNumberedSectionImages(
      destDocs || [],
      INITIAL_DESTINATIONS
    );
    rawJourneys = applyNumberedSectionImages(
      journeyDocs || [],
      INITIAL_JOURNEYS
    );
    rawContactInfo = contactDoc
      ? sanitizeContactDocument(JSON.parse(JSON.stringify(contactDoc)))
      : null;
  } else {
    const content = await getPublicWebsiteContent();
    rawDestinations = (
      content.destinations?.length ? content.destinations : DESTINATIONS_DATA
    ).filter((d: any) => getDestinationOrderIndex(d) < 999);
    rawJourneys = content.journeys?.length
      ? content.journeys
      : SIGNATURE_JOURNEYS;
    rawContactInfo = content.contactInfo;
  }

  const orderedDestinations = rawDestinations
    .filter((d) => isPubliclyPublished(d) && Boolean(d?.image))
    .sort((a, b) => getDestinationOrderIndex(a) - getDestinationOrderIndex(b))
    .map(serializeDestination);

  const publishedJourneys = rawJourneys.filter((j) => isPubliclyPublished(j));
  const suggestedJourneys = FEATURED_JOURNEY_IDS.map((jid) =>
    publishedJourneys.find((j) => j.id === jid)
  )
    .filter(Boolean)
    .map(serializeJourney);

  const contact = resolveContactInfo(rawContactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    "Hello Jibu, I would like to plan a tailor-made Christmas & New Year journey in Kerala."
  );

  return {
    destinations: orderedDestinations,
    suggestedJourneys,
    whatsAppHref,
  };
}

export default async function ChristmasNewYearKeralaPage() {
  const { destinations, suggestedJourneys, whatsAppHref } =
    await loadLiveFestiveGuideData();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}${PAGE_PATH}#article`,
    headline: "Christmas & New Year in Kerala — Festive Travel Guide",
    description:
      "Where to celebrate Christmas and New Year in Kerala across Fort Kochi, Munnar, Wayanad, Alleppey, Kumarakom, Varkala, Marari, Kannur and Kasaragod.",
    image: `${SITE_URL}${POSTER_IMAGE_PATH}`,
    datePublished: "2026-12-13T09:00:00+05:30",
    dateModified: "2026-12-13T09:00:00+05:30",
    inLanguage: "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${PAGE_PATH}`,
    },
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Jibu Thomas",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const faqSchema = generateFAQSchema(FESTIVE_FAQS);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Travel Guide", path: "/journal" },
    { name: "Christmas & New Year in Kerala", path: PAGE_PATH },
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

        <FestiveGuideView
          posterImage={POSTER_IMAGE_PATH}
          destinations={destinations}
          suggestedJourneys={suggestedJourneys}
          whatsAppHref={whatsAppHref}
        />

        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
