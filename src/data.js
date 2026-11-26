// Builds the correct path for files in /public (works with base "./")
export const asset = (p) => import.meta.env.BASE_URL + p;

export const WHATSAPP_NUMBER = "919967253567";

export const logos = {
  pl: asset("swapimgs/swap1.png"),
  dl: asset("swapimgs/swap3.png"),
  te: asset("swapimgs/swap4.png"),
  tr: asset("swapimgs/swap2.png"),
  bd: asset("swapimgs/WHITE%202.png"),
};

export const roles = ["Entrepreneur", "Content Creator", "Chairman, ST Group", "Mentor", "Fitness Enthusiast"];

/* ---------------------------------------------------------------
   VENTURES  (brief: Planning Labs first, then Dezain Labs, Bandhan)
   Drop a real photo at the `photo` path. Until it exists, the
   page shows the venture logo on a charcoal panel instead.
   `href` opens each venture's own website in a new tab.
---------------------------------------------------------------- */
export const ventures = [
  {
    id: "pl",
    kind: "Experiential & Digital Marketing",
    name: "Planning Labs",
    logo: logos.pl,
    photo: asset("swapimgs/ventures/planning-labs.jpg"),
    text: [
      "I founded Planning Labs in 2014 to turn concepts into brand experiences people remember: BTL activations, corporate events, exhibitions, product launches and team-building.",
      "On the digital side we run social media, paid advertising, content, influencer campaigns and design.",
    ],
    cta: "Visit Planning Labs",
    href: "https://www.planninglabs.in/",
  },
  {
    id: "dl",
    kind: "Interior Design",
    name: "Dezain Labs",
    logo: logos.dl,
    photo: asset("swapimgs/ventures/dezain-labs.jpg"),
    text: [
      "Dezain Labs, started in 2019, is an interior design studio built around space-saving solutions that make compact homes and offices work harder, without losing their style.",
    ],
    cta: "Visit Dezain Labs",
    href: "https://dezainlabs.com/",
  },
  {
    id: "bd",
    kind: "Cross-Culture Weddings",
    name: "Bandhan Weddings",
    logo: logos.bd,
    photo: asset("swapimgs/ventures/bandhan.jpg"),
    text: [
      "Bandhan brings different traditions, rituals and families into one celebration, from Indian-South African to Maharashtrian-Bengali fusion weddings.",
    ],
    cta: "Visit Bandhan Weddings",
    href: "https://bandhanweddings.in/",
  },
];

export const alsoInGroup = [
  {
    id: "te",
    name: "Tarsh Enterprises",
    kind: "Trading & Supply",
    logo: logos.te,
    text: "Founded in 2022. Medical equipment supply, trading, import-export and bulk procurement.",
  },
  {
    id: "tr",
    name: "Trishala Realty",
    kind: "Real Estate",
    logo: logos.tr,
    text: "Commercial property sales, home loan assistance and investment advisory.",
  },
];

// every company, used by the logo strip
export const allCompanies = [...ventures, ...alsoInGroup];

/* ---------------------------------------------------------------
   SELECTED WORK  (brief: Marsh PEMA, Generali Central, MIDC)
   CONFIRM each description and client permission before launch,
   then add the photos at the `photo` paths.
---------------------------------------------------------------- */
export const work = [
  {
    client: "Marsh",
    title: "Marsh PEMA",
    scope: "Corporate programme planned and delivered by Planning Labs.", // CONFIRM
    photo: asset("swapimgs/work/marsh-pema.jpg"),
  },
  {
    client: "Generali Central",
    title: "Women's football activation",
    scope: "Brand activation built around women's football, run end to end by Planning Labs.", // CONFIRM
    photo: asset("swapimgs/work/generali-football.jpg"),
  },
  {
    client: "MIDC",
    title: "Exhibition pavilion",
    scope: "Exhibition pavilion designed, built and managed by Planning Labs.", // CONFIRM
    photo: asset("swapimgs/work/midc-pavilion.jpg"),
  },
];

/* ---------------------------------------------------------------
   MY JOURNEY
---------------------------------------------------------------- */
export const timeline = [
  ["1992", "Born"],
  ["2008", "Completed schooling"],
  ["2011", "Dropped out of engineering & took first job"],
  ["2013", "Career shift begins"],
  ["2014", "Founded Planning Labs"],
  ["2019", "Started Dezain Labs"],
  ["2023–24", "Entered trading business"],
  ["2025", "Recognition with multiple awards"],
  ["2025", "Owns 5 companies"],
];

// change the numbers to your real numbers
export const stats = [
  { to: 10, label: "Cities" },
  { to: 5, label: "Countries" },
  { to: 3, label: "Continents" },
];

export const awardPhotos = [
  { src: asset("swapimgs/swapniil%20(51).jpg"), alt: "Swapniil with an award" },
  { src: asset("swapimgs/swapniil%20(52).jpg"), alt: "Indian Entrepreneurship Awards" },
];

export const awards = [
  { img: "swapimgs/award/Glaze%20Iconic.png", title: "The Glaze Iconic Awards India 2023", text: "Honors visionary leaders and change-makers driving innovation and excellence across sectors." },
  { img: "swapimgs/award/40%20under%2040.png", title: "Glaze 40 Under 40", text: "Celebrates 40 young leaders and entrepreneurs under 40 who are redefining success." },
  { img: "swapimgs/award/ISA%20.png", title: "ISA Maharashtra Section Appreciation Award", text: "Presented to Planning Labs as a valuable partner at the Power, Petroleum and Automation Convention, CIDCO Navi Mumbai, February 2024." },
  { img: "swapimgs/award/iconic%20of%20Asia.png", title: "Icons of Asia", text: "Honors influential leaders and entrepreneurs setting benchmarks in innovation and leadership." },
  { img: "swapimgs/award/Azadi%20ka%20amarit.png", title: "Azadi Ka Amrit Mahotsav Recognition", text: "A national initiative celebrating 75 years of India’s independence." },
  { img: "swapimgs/award/IEMS.png", title: "Indian Entrepreneurship Awards 2023", text: "Presented by IEMS to visionary leaders making impactful contributions to business and innovation." },
];

export const culture = [
  { img: "swapimgs/company-culture%20(1).jpg", alt: "Company culture", title: "Company Culture", text: "Every festival, birthday and team achievement is celebrated with enthusiasm. A happy team is a high-performing team, and creativity thrives where everyone feels valued." },
  { img: "swapimgs/community-upliftment%20(2).jpeg", alt: "Community upliftment", title: "Community Upliftment", text: "From building a cricket club in his hometown of Boste to supporting youth development and local engagement, giving back is a purpose-driven mission." },
  { img: "swapimgs/meal-for-changes%20(4).jpeg", alt: "Meals for changes", title: "Meals For Changes", text: "No child should go hungry. Swapniil supports food donations and school meal distribution, because it is about fueling futures." },
];

export const socials = [
  { href: "https://www.youtube.com/@Swapniilontherise", icon: "images/youtube-icon.svg", alt: "YouTube" },
  { href: "https://www.instagram.com/swapniilontherise/", icon: "images/Instagram.svg", alt: "Instagram" },
  { href: "https://www.facebook.com/share/16ShLuZNQa/?mibextid=qi2Omg", icon: "swapimgs/facebook-svgrepo-com.svg", alt: "Facebook" },
];

// the two enquiry routes in the brief
export const enquiryRoutes = [
  { id: "project", title: "Project enquiries", text: "An event, activation, exhibition or campaign? Tell me what you have in mind.", msg: "Hi Swapniil, I'd like to discuss a project with Planning Labs." },
  { id: "partner", title: "Agency partnerships", text: "Agencies, brands and collaborators who want to build something together.", msg: "Hi Swapniil, I'd like to explore a partnership." },
];