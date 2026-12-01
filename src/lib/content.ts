/**
 * Matrix site content.
 *
 * Team, portfolio and office data mirror matrix.vc. Imagery is still served
 * from the Webflow CDN the published site uses; swap `CDN` for a Matrix-owned
 * bucket (or local files in /public) when assets move.
 */

import { type CompanyProfile, companyProfiles } from "./companyProfiles";

const CDN = "https://cdn.prod.website-files.com";
export const TEAM_ASSET = `${CDN}/663b9330caa37b52deb117a2/`;
export const SITE_ASSET = `${CDN}/663b79ad4731f5c7c99029dd/`;

/* ------------------------------------------------------------------ team */

export type TeamGroup = "investing" | "operations" | "emeritus";

export type Social = {
  kind: "website" | "linkedin" | "x" | "instagram";
  href: string;
};

export type Person = {
  group: TeamGroup;
  name: string;
  focus: string;
  companies: string[];
  image: string;
  socials: Social[];
};

export const teamGroups: { id: TeamGroup; label: string }[] = [
  { id: "investing", label: "Investing" },
  { id: "operations", label: "Operations" },
  { id: "emeritus", label: "Emeritus" },
];

export const people: Person[] = [
  {
    group: "investing",
    name: "Antonio Rodriguez",
    focus: "AI, Frontier",
    companies: ["Aluna", "Luma AI", "Markforged", "Owl Labs", "Sesame", "Suno", "Trisk Bio"],
    image: "663b933e13a562800aaa4cb9_antonio.jpg",
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/antrod/" },
      { kind: "x", href: "https://twitter.com/antrod" },
    ],
  },
  {
    group: "investing",
    name: "Dana Stalder",
    focus: "FinTech, B2B",
    companies: ["ApartmentList", "Baselane", "EarnIn", "Flex", "Mudflap", "Side", "Steadily", "Zest AI"],
    image: "663b9361f896f20e8a886c87_Dana%20Stalder.jpg",
    socials: [{ kind: "linkedin", href: "https://www.linkedin.com/in/dcstalder/" }],
  },
  {
    group: "investing",
    name: "Ilya Sukhar",
    focus: "AI, Infrastructure",
    companies: ["August Health", "Chameleon", "Fivetran", "Flock Safety", "Mashgin", "Parabola", "Sieve"],
    image: "663b9393787f42fd8be059ce_Ilya%20Sukhar.jpg",
    socials: [
      { kind: "website", href: "https://ilya.sukhar.com/" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/ilyasukhar/" },
      { kind: "x", href: "https://twitter.com/ilyasu" },
    ],
  },
  {
    group: "investing",
    name: "Kojo Osei",
    focus: "AI, Infrastructure",
    companies: ["Hookdeck", "Ampersand", "LM Studio"],
    image: "6648c14a3f250f2a0d9bc2e7_kojo.jpg",
    socials: [
      { kind: "website", href: "http://kojo.blog" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/kwosei/" },
      { kind: "x", href: "https://twitter.com/heykojo" },
    ],
  },
  {
    group: "investing",
    name: "Matt Brown",
    focus: "FinTech, B2B",
    companies: ["Rainforest", "Light", "Meadow", "Reach"],
    image: "6648c7523222abe8371e9332_Matt%20Brown.jpg",
    socials: [
      { kind: "website", href: "https://www.mtb.xyz/" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/matttb/" },
      { kind: "x", href: "https://twitter.com/mattbrown" },
    ],
  },
  {
    group: "investing",
    name: "Stan Reiss",
    focus: "Semiconductors",
    companies: ["Baya Systems", "Centaur Labs", "Lightforce", "Lightmatter", "LogRocket", "Nubis", "Xtalic"],
    image: "6648c7699a59ec15418ecef8_stann%20reiss.jpg",
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/stanreiss/" },
      { kind: "x", href: "https://twitter.com/stanreiss" },
    ],
  },
  {
    group: "investing",
    name: "TJ Parker",
    focus: "HealthTech, Consumer",
    companies: ["General Medicine", "Headlight", "Mevo"],
    image: "6648c76fd106584c9ee88e6d_TJ%20Parker.jpg",
    socials: [
      { kind: "website", href: "https://tjparker.com/" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/tjparker1/" },
      { kind: "x", href: "https://twitter.com/tjparker" },
      { kind: "instagram", href: "https://www.instagram.com/tjparker/" },
    ],
  },
  {
    group: "operations",
    name: "Andrea Black",
    focus: "COO",
    companies: [],
    image: "66539fc4509712bda4c6755f_Andrea_30m%20(2).jpg",
    socials: [{ kind: "linkedin", href: "https://www.linkedin.com/in/andrealblack/" }],
  },
  {
    group: "operations",
    name: "Erin Mauro",
    focus: "CFO",
    companies: [],
    image: "68dd2d115f7a29a45356e37a_Erin.png",
    socials: [{ kind: "linkedin", href: "https://www.linkedin.com/in/erin-mauro/" }],
  },
  {
    group: "operations",
    name: "Phyllis Doherty",
    focus: "Administrative Partner",
    companies: [],
    image: "6648d1d240e4e13ed9ef05a9_phyllis.jpg",
    socials: [],
  },
  {
    group: "operations",
    name: "Scott Khanna",
    focus: "Talent Partner",
    companies: [],
    image: "6648d2a16a7583a27559b746_scott%20khanna.jpg",
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/scottkhanna/" },
      { kind: "x", href: "https://x.com/scottkhanna" },
    ],
  },
  {
    group: "emeritus",
    name: "Tim Barrows",
    focus: "Infrastructure",
    companies: ["CloudZero"],
    image: "6648c786e8ec0f7ed7e08b34_tim%20barrows.jpg",
    socials: [],
  },
  {
    group: "emeritus",
    name: "Paul Ferri",
    focus: "Founder",
    companies: [],
    image: "6648d14190acd39f2255ab7f_paul.jpg",
    socials: [],
  },
  {
    group: "emeritus",
    name: "Andrew Verhalen",
    focus: "Infrastructure",
    companies: ["Sila"],
    image: "6648d1802395ca8b83600d0a_andrew%20v.jpg",
    socials: [{ kind: "linkedin", href: "https://www.linkedin.com/in/andrew-verhalen-63115b29/" }],
  },
  {
    group: "emeritus",
    name: "David Skok",
    focus: "B2B, Infrastructure",
    companies: ["Apollo GraphQL", "CloudBees", "Salsify", "Smartcat"],
    image: "6648d163c4bf3f4e76bc5aa0_david%20skok.jpg",
    socials: [
      { kind: "website", href: "https://www.forentrepreneurs.com/" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/dskok/" },
      { kind: "x", href: "https://x.com/BostonVC" },
    ],
  },
];

/* ------------------------------------------------------------- portfolio */

export type Featured = {
  name: string;
  logo: string;
  href: string;
  /** Shown when the tile expands. */
  detail: string;
};

export const featured: Featured[] = [
  {
    name: "Afterpay",
    logo: "663b9cadfc4ec862c741d9d7_afterpay.svg",
    href: "https://www.afterpay.com/en-US",
    detail: "FinTech · Acquired",
  },
  { name: "Apple", logo: "6653a35d099d97a9a345be99_apple.svg", href: "https://www.apple.com/", detail: "Consumer · IPO" },
  { name: "Canva", logo: "663b9c83ec9abad2ce9d4b7a_canva.svg", href: "https://www.canva.com/en_gb/", detail: "B2B" },
  { name: "Fivetran", logo: "664fb08c68e6230a9c019749_Frame.svg", href: "https://www.fivetran.com/", detail: "Infrastructure" },
  {
    name: "Flex",
    logo: "68ee685eba8cf3b83f8926e6_688a66e830aeadfd77beb59f_flex-logo-black.svg",
    href: "https://getflex.com/",
    detail: "FinTech · Consumer",
  },
  {
    name: "Flock Safety",
    logo: "663b9ccb4cef2d739f0c9171_flock%20safety.svg",
    href: "https://www.flocksafety.com/",
    detail: "AI",
  },
  { name: "Hubspot", logo: "663b9c5b32d158d3dc27675f_hubspot.svg", href: "https://www.hubspot.com/", detail: "B2B · IPO" },
  {
    name: "Luma AI",
    logo: "68ee64587450b16bbe36690e_d9d08a9c02f2fc01a88bb2c592ed2992-1757958538.avif",
    href: "https://lumalabs.ai/",
    detail: "AI",
  },
  {
    name: "Oculus",
    logo: "663b9c9022ed95b12cb75881_oculus.svg",
    href: "https://www.forbes.com/sites/briansolomon/2014/03/25/facebook-buys-oculus-virtual-reality-gaming-startup-for-2-billion/",
    detail: "Frontier · Acquired",
  },
  {
    name: "Sila",
    logo: "6a79da861aaf3f17a807730d_6a79da47f432f330ecc86a94_sila.svg",
    href: "https://www.silanano.com/",
    detail: "Frontier",
  },
  {
    name: "Suno",
    logo: "68dd283fd0ad282e3c15e039_SUNO_Wordmark_VinylBlack.png",
    href: "https://suno.com/",
    detail: "AI · Consumer",
  },
  { name: "Zendesk", logo: "663b9c9d9e6a78dcef3835bd_zendesk.svg", href: "https://www.zendesk.com/", detail: "B2B · IPO" },
];

export const portfolioFilters = {
  status: ["Acquired", "IPO"],
  sector: ["AI", "B2B", "Consumer", "FinTech", "Frontier", "HealthTech", "Infrastructure", "Semiconductors"],
};

type CompanySeed = [name: string, tags: string, href?: string];

const companySeeds: CompanySeed[] = [
  ["15Five", "B2B", "https://www.15five.com/"],
  ["Acacia", "Semiconductors IPO", "https://acacia-inc.com/"],
  ["Accord", "B2B", "https://inaccord.com/"],
  ["Affirmed", "Infrastructure Acquired", "https://www.affirmednetworks.com/"],
  ["Afterpay", "FinTech Consumer Acquired", "https://www.afterpay.com/en-US"],
  ["Airvana", "Infrastructure IPO", "https://www.commscope.com/press-releases/2015/commscope-completes-acquisition-of-airvana/"],
  ["Alteon", "Infrastructure IPO", "https://www.radware.com/products/alteon/"],
  ["Aluna", "HealthTech", "https://alunacare.com/"],
  ["Ambarella", "Semiconductors IPO", "https://www.ambarella.com/"],
  ["AMCC", "Infrastructure Acquired", "https://www.eetimes.com/amcc-to-acquire-cimaron-for-155-million/"],
  ["Ampersand", "Infrastructure", "https://www.withampersand.com/"],
  ["ApartmentList", "Consumer", "https://www.apartmentlist.com/"],
  ["Apollo GraphQL", "Infrastructure", "https://www.apollographql.com/"],
  ["AppIQ", "Infrastructure Acquired", "https://www.networkcomputing.com/network-automation/hp-finalizes-appiq-acquisition-details-server-and-storage-roadmap"],
  ["Apple", "Consumer IPO", "https://www.apple.com/"],
  ["Argon", "Infrastructure Acquired", "https://www.nytimes.com/1999/03/09/business/international-business-siemens-buys-2-companies-to-enter-data-networking.html"],
  ["ArrowPoint", "Infrastructure Acquired", "https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2000/m05/cisco-systems-to-acquire-arrowpoint-communications.html"],
  ["Aruba", "Infrastructure IPO", "https://www.arubanetworks.com/"],
  ["August Health", "HealthTech", "https://www.augusthealth.com/"],
  ["Baselane", "FinTech B2B", "https://www.baselane.com/"],
  ["Baya Systems", "Semiconductors", "https://www.bayasystems.com/"],
  ["Benny", "FinTech", "https://www.bennyapi.com/"],
  ["Bonsai", "FinTech", "https://www.hellobonsai.com/"],
  ["Broadband Access", "Infrastructure Acquired", "https://money.cnn.com/2000/09/20/deals/adc/"],
  ["Bugsnag", "Infrastructure Acquired", "https://www.bugsnag.com/blog/bugsnag-joins-smartbear/"],
  ["Camiant", "Infrastructure Acquired", "https://www.nexttv.com/news/tekelec-acquires-camiant-130-million-258441"],
  ["Canva", "B2B", "https://www.canva.com/en_gb/"],
  ["Care.com", "Consumer IPO", "https://www.care.com/"],
  ["Cascade", "Infrastructure Acquired", "https://cascadecomm.com/"],
  ["Centaur Labs", "AI HealthTech", "https://www.centaurlabs.com/"],
  ["Chameleon", "B2B", "https://www.chameleon.io/"],
  ["CloudBees", "Infrastructure", "https://www.cloudbees.com/"],
  ["CloudSwitch", "Infrastructure Acquired", "https://www.verizon.com/about/news/verizon-acquires-cloudswitch"],
  ["CloudZero", "Infrastructure", "https://www.cloudzero.com/"],
  ["CommonGround", "AI", "https://www.commonground-ai.com/"],
  ["Concerto", "FinTech", "https://www.concertocard.com/"],
  ["Conductor", "AI", "https://conductor.build/"],
  ["Confer", "Infrastructure Acquired", "https://www.wsj.com/articles/carbon-black-to-acquire-confer-in-100-m-deal-1468927501"],
  ["Copper Mountain", "Infrastructure IPO", "https://www.wsj.com/articles/SB926621300915430381"],
  ["Cosmos", "Consumer", "https://www.cosmos.so/"],
  ["Courier", "Infrastructure", "https://www.courier.com/"],
  ["CTRL Labs", "Frontier Acquired", "https://www.meta.com/"],
  ["EarnIn", "FinTech", "https://www.earnin.com/home-new/"],
  ["Educative", "Consumer", "https://www.educative.io/"],
  ["Emerge Tools", "Infrastructure", "https://www.emergetools.com/"],
  ["Empirix", "Semiconductors Acquired", "https://www.infovista.com/press-release/infovista-acquires-empirix"],
  ["Fabletics", "Consumer", "https://www.fabletics.com/"],
  ["FedEx", "Frontier IPO", "https://www.fedex.com/global/choose-location.html"],
  ["Fini", "Infrastructure", "https://www.usefini.com"],
  ["Fivetran", "Infrastructure", "https://www.fivetran.com/"],
  ["Flex", "FinTech Consumer", "https://getflex.com/"],
  ["Flock Safety", "AI", "https://www.flocksafety.com/"],
  ["General Medicine", "HealthTech", "https://www.generalmedicine.co/"],
  ["Gentrace", "AI", "https://gentrace.ai/"],
  ["Gilt Groupe", "Consumer Acquired", "https://www.hbcheritage.ca/history/acquisitions/gilt"],
  ["GOAT", "Consumer", "https://www.goat.com/"],
  ["GrabCAD", "Infrastructure Acquired", "https://investors.stratasys.com/news-events/press-releases/detail/234/stratasys-completes-acquisition-of-grabcad"],
  ["Hashboard", "B2B", "https://hashboard.com/"],
  ["Headlight", "Consumer HealthTech", "https://headlight.health/"],
  ["Hookdeck", "Infrastructure", "https://hookdeck.com/"],
  ["Hubspot", "B2B IPO", "https://www.hubspot.com/"],
  ["Infinity AI", "AI", "https://infinity.ai/"],
  ["Inflection", "B2B Acquired", "https://www.bizjournals.com/sanjose/news/2022/04/12/checkr-scoops-up-inflection-in-400m-deal.html"],
  ["JBoss", "Infrastructure Acquired", "https://www.redhat.com/en/technologies/jboss-middleware/application-platform"],
  ["Keeper Tax", "FinTech", "https://www.keepertax.com/"],
  ["Kolide", "Infrastructure Acquired", "https://blog.1password.com/1password-acquires-kolide/"],
  ["Lam Research", "Semiconductors IPO", "https://www.lamresearch.com/"],
  ["Lever", "B2B Acquired", "https://www.lever.co/"],
  ["Light", "B2B FinTech Infrastructure", "https://www.poweredbylight.com/"],
  ["Lightforce", "HealthTech", "https://lf.co/"],
  ["Lightmatter", "Semiconductors", "https://lightmatter.co/"],
  ["Lightspark", "FinTech", "https://www.lightspark.com/"],
  ["LM Studio", "AI", "https://lmstudio.ai/"],
  ["LogRocket", "Infrastructure", "https://logrocket.com/"],
  ["Luma AI", "AI", "https://lumalabs.ai/"],
  ["Markforged", "Frontier IPO", "https://markforged.com/"],
  ["Mashgin", "AI", "https://www.mashgin.com/"],
  ["Meadow", "FinTech B2B", "https://www.meadowfi.com/"],
  ["Mesa", "FinTech", "https://earlypay.joinmesa.com/"],
  ["Meshcapade", "AI", "https://meshcapade.com/"],
  ["Mevo", "HealthTech", "https://mevo.com.br/"],
  ["Mudflap", "FinTech", "https://www.mudflapinc.com/"],
  ["Namely", "B2B Acquired", "https://namely.com/"],
  ["Netezza", "Infrastructure Acquired", "https://www.ibm.com/products/netezza"],
  ["nference", "HealthTech", "https://nference.com/"],
  ["Nubis", "Semiconductors", "https://www.nubis-inc.com/"],
  ["Objective", "Acquired"],
  ["Oculus", "Frontier Consumer Acquired", "https://www.forbes.com/sites/briansolomon/2014/03/25/facebook-buys-oculus-virtual-reality-gaming-startup-for-2-billion/"],
  ["OmniML", "Semiconductors Acquired", "https://www.datacenterdynamics.com/en/news/nvidia-acquires-omniml-for-ai-edge-workloads/"],
  ["ONDisplay", "B2B IPO", "https://www.marketwatch.com/story/ipo-report-ondisplay-lights-up-new-issues-market"],
  ["OpenPages", "B2B Acquired", "https://www.prnewswire.com/news-releases/ibm-to-acquire-openpages-102948254.html"],
  ["Openwave", "B2B IPO", "https://money.cnn.com/1999/06/11/technology/phone/"],
  ["Owl Labs", "Frontier", "https://owllabs.com/"],
  ["Parabola", "B2B", "https://parabola.io/"],
  ["PayRange", "FinTech", "https://www.payrange.com/"],
  ["Pingo", "AI Consumer", "https://mypingoai.com/"],
  ["Pixcel", "", "https://www.pixcel.com/"],
  ["Plexxi", "Infrastructure Acquired", "https://www.networkcomputing.com/data-center-networking/hewlett-packard-enterprise-scoops-up-plexxi"],
  ["Polyvore", "Consumer Acquired", "https://finance.yahoo.com/news/yahoo-completes-acquisition-shopping-website-175505318.html"],
  ["Postmates", "Consumer Acquired", "https://postmates.com/"],
  ["PostPath", "B2B Acquired"],
  ["Poynt", "FinTech Acquired"],
  ["Prominet", "Infrastructure Acquired"],
  ["QPID", "HealthTech Acquired"],
  ["Quora", "Consumer", "https://www.quora.com/"],
  ["Rainforest", "FinTech", "https://www.rainforestpay.com/"],
  ["Reach", "FinTech", "https://embedreach.com"],
  ["Redstone", "Infrastructure Acquired"],
  ["Relace", "AI"],
  ["Reshop", "FinTech"],
  ["Salient", "AI B2B"],
  ["Salsify", "B2B", "https://www.salsify.com/"],
  ["SanDisk", "Semiconductors IPO"],
  ["Sesame", "AI Frontier", "https://www.sesame.com/"],
  ["Side", "FinTech", "https://www.side.com/"],
  ["Sieve", "AI Infrastructure", "https://www.sievedata.com/"],
  ["Sila", "Frontier", "https://www.silanano.com/"],
  ["SilverStream", "Infrastructure IPO"],
  ["SiTera", "Semiconductors Acquired"],
  ["Smartcat", "AI", "https://www.smartcat.com/"],
  ["Sonus", "Infrastructure IPO"],
  ["Splitwise", "FinTech", "https://www.splitwise.com/"],
  ["Spring Tide", "Infrastructure Acquired"],
  ["Starent", "Infrastructure IPO"],
  ["Steadily", "FinTech", "https://www.steadily.com/"],
  ["Suno", "AI Consumer", "https://suno.com/"],
  ["Sycamore", "Infrastructure IPO"],
  ["Tabblo", "Consumer Acquired"],
  ["Taxa", "Consumer"],
  ["Tealeaf", "Infrastructure Acquired"],
  ["Teammates", "AI B2B"],
  ["Tencor", "Semiconductors Acquired"],
  ["The Echo Nest", "AI Acquired"],
  ["The Ladders", "Consumer"],
  ["Tivoli Software", "Infrastructure Acquired"],
  ["Trisk Bio", "HealthTech", "https://triskbio.com/"],
  ["Turnstone", "Infrastructure IPO"],
  ["Unidesk", "B2B Acquired"],
  ["Veritas", "Infrastructure IPO"],
  ["Vermeer", "Infrastructure Acquired"],
  ["WatchGuard", "Infrastructure IPO"],
  ["Winphoria", "Infrastructure Acquired"],
  ["Xilinx", "Semiconductors Acquired"],
  ["Xtalic", "Frontier", "http://www.xtalic.com/"],
  ["Zendesk", "B2B IPO", "https://www.zendesk.com/"],
  ["Zest AI", "AI", "https://www.zest.ai/"],
  ["Zong", "FinTech Acquired"],
];

export type Company = { name: string; tags: string[]; href?: string } & CompanyProfile;

export const companies: Company[] = companySeeds
  .map(([name, tags, href]) => {
    const profile = companyProfiles[name] ?? {};
    /* Unapproved copy stays out of production; see companyProfiles.ts. */
    const hidden = profile.isDraft && process.env.NODE_ENV === "production";
    return {
      ...profile,
      name,
      tags: tags ? tags.split(" ") : [],
      href,
      description: hidden ? undefined : profile.description,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

/** Founded through exit, in order, leaving out whatever isn't known. */
export function companyMilestones({ founded, partnered, ipo, badge }: Company) {
  const year = (pattern: RegExp) => Number(badge?.match(pattern)?.[1]) || undefined;
  return [
    { label: "Founded", year: founded },
    { label: "Partnered", year: partnered },
    { label: "IPO", year: ipo ?? year(/^IPO · (\d{4})$/) },
    { label: "Acquired", year: year(/^Acquired by .+ · (\d{4})$/) },
  ].filter((milestone) => milestone.year);
}

const companyHrefByName = new Map(companies.filter((c) => c.href).map((c) => [c.name, c.href!]));

export function companyHref(name: string) {
  return companyHrefByName.get(name);
}

/* -------------------------------------------------------------- articles */

export type Article = {
  /** The page lives at /articles/<slug>. */
  slug: string;
  title: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  /** Lists the article in this company's panel. Must match its name in the portfolio. */
  company?: string;
  /** One string per paragraph. */
  body: string[];
};

const PLACEHOLDER_BODY = ["Placeholder: replace with the approved article before publishing."];

/** Sample content from the mockups. Only 15Five has mockup copy; dates are placeholders. */
export const articles: Article[] = [
  {
    slug: "investing-in-15five",
    title: "Investing in 15Five",
    date: "2026-10-21",
    company: "15Five",
    body: [
      "The best companies make difficult work feel simple. 15Five gives managers a clear way to understand their teams, support their people, and build stronger organizations.",
      "We first met the 15Five team while they were building a more useful rhythm between managers and employees. Their belief was straightforward: people do better work when expectations, feedback, and progress remain visible.",
      "That idea matters because management systems often create more work than they remove. 15Five takes the opposite approach. The product turns recurring conversations into a lightweight habit and gives leaders a clearer view of where teams need help.",
      "That durable point of view matters. 15Five has stayed focused on the relationship between strong managers, engaged teams, and company performance. That focus gives the company room to build an enduring platform.",
    ],
  },
  {
    slug: "general-medicine-series-b",
    title: "General Medicine raises a $120M Series B",
    date: "2026-10-21",
    company: "General Medicine",
    body: PLACEHOLDER_BODY,
  },
  {
    slug: "takeoff-acquired-by-sierra",
    title: "Congrats to Takeoff on their acquisition by Sierra!",
    date: "2026-10-21",
    body: PLACEHOLDER_BODY,
  },
  {
    slug: "afterpay-joins-block",
    title: "Afterpay Joins Block",
    date: "2026-10-21",
    company: "Afterpay",
    body: PLACEHOLDER_BODY,
  },
];

/**
 * Slugs to feature above the fold on the homepage, for the week or so of an
 * announcement. Usually empty, which hides the block; only the first three show.
 */
const promotedSlugs = ["general-medicine-series-b", "takeoff-acquired-by-sierra"];

export const promotedArticles = promotedSlugs
  .slice(0, 3)
  .flatMap((slug) => articles.filter((a) => a.slug === slug));

/** Newest first. ISO dates sort as strings. */
export function companyArticles(name: string) {
  return articles
    .filter((a) => a.company === name)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatArticleDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/* ------------------------------------------------------------------ news */

export type NewsItem = {
  id: string;
  category: string;
  date: string;
  headline: string;
  summary: string;
  /** Optional destination — omit and the card renders without a link. */
  href?: string;
};

/** Placeholders: replace with approved Matrix updates before publishing. */
export const newsItems: NewsItem[] = [
  {
    id: "perspective",
    category: "Perspective",
    date: "Sep 2026",
    headline: "Ideas that hold up over the long term.",
    summary:
      "A place for Matrix perspectives, founder essays, and the questions worth following as a market forms.",
  },
  {
    id: "investments",
    category: "Investments",
    date: "Aug 2026",
    headline: "New companies. Technical conviction.",
    summary:
      "A home for investment announcements and the early beliefs behind each partnership, written the week we commit.",
  },
  {
    id: "portfolio",
    category: "Portfolio",
    date: "Aug 2026",
    headline: "What our founders are building now.",
    summary:
      "Updates from the companies and the people building through the next technical shift, in their own words.",
  },
];

/* --------------------------------------------------------------- contact */

export type Office = {
  city: string;
  image: string;
  address: string[];
  phone: string;
  phoneHref: string;
};

export const offices: Office[] = [
  {
    city: "San Francisco",
    image: "66df0b312ede72c2a687e9c1_KB_Matrix-9-Edit%20(1).avif",
    address: ["535 Mission Street, Suite 2600", "San Francisco, CA 94105"],
    phone: "650-798-1600",
    phoneHref: "tel:+16507981600",
  },
  {
    city: "Boston",
    image: "66533b95fa811b86cb6f5918_matrix-boston-office%202.avif",
    address: ["101 Main Street, 17th Floor", "Cambridge, MA 02142"],
    phone: "617-494-1223",
    phoneHref: "tel:+16174911223",
  },
];

export const contactEmail = "info@matrix.vc";

export const footerLinks = [
  {
    label: "Matrix Press Kit",
    href: "https://drive.google.com/drive/u/0/folders/157dqchFFJLnMGddC7X-8aUi_knapIozo",
  },
  {
    label: "Matrix Partners LP Login",
    href: "https://dynamo.dynamosoftware.com/tenant/d7.dynamosoftware.com/matrix/Matrix-lps",
  },
];

/**
 * Nav targets, in page order. `anchor` is what the link scrolls to — Team
 * aims at the spacer above the section so the heading lands under the nav.
 */
export const sections = [
  { id: "header", label: "About", anchor: "header" },
  { id: "team", label: "Team", anchor: "team-anchor" },
  { id: "portfolio", label: "Portfolio", anchor: "portfolio" },
  { id: "contact", label: "Contact", anchor: "contact" },
];

/* ------------------------------------------------------------------ copy */

export const heroCopy = [
  "Matrix is an early-stage venture capital firm, investing from idea through Series A. As a close-knit team of former founders and company builders, we've partnered with companies from Apple and FedEx to Oculus and Canva.",
  "We're contrarians who invest with conviction, working with founders who have deep technical expertise and a specific vision of the future.",
];

export const tagline = "We are steady, engage early, and wear well.";
export const mobileMenuTagline = "We engage early, wear well, and are steady.";
export const copyright = "\u00a9 2025 Matrix Management Corporation";

export const sectionLeads = {
  team: "A close-knit team of former founders and company builders. We are selective in our investments and generous with our time.",
  portfolio:
    "Challengers, contrarians, risk-takers, and status-quo-breakers. Our portfolio companies are built by founders with deep technical expertise and a specific vision of the future.",
  contact: "It\u2019s never too early to get to know us.",
};
