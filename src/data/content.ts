export const links = {
  email: "abhiramtiyu@gmail.com",
  linkedin: "https://www.linkedin.com/in/abhiram-tiyu-b30b564b",
  github: "https://github.com/abhiramtiyu-tech",
};

export const stats = [
  { value: "11+", label: "years in front-end" },
  { value: "2M+", label: "users on shipped products" },
  { value: "4", label: "Fortune 500 clients" },
  { value: "2015", label: "first DSLR, Nandankanan", accent: true },
];

export type ClientWork = {
  client: string;
  title: string;
  desc: string;
  stack: string;
};

export const work: { n: string; org: string; clients: ClientWork[] }[] = [
  {
    n: "01",
    org: "Publicis Sapient",
    clients: [
      {
        client: "Tapestry",
        title: "Luxury ecommerce platform",
        desc: "Headless AEM SPA for a global luxury brand — templating, component authoring, Core Web Vitals at scale.",
        stack: "React 18 · AEM SPA SDK · Next.js",
      },
      {
        client: "True Value",
        title: "Hardware retail platform",
        desc: "Inventory-aware UI, store locator and product configuration on AEM with a React SPA layer.",
        stack: "React · AEM · TypeScript · Redux",
      },
      {
        client: "Do It Best",
        title: "B2B commerce experience",
        desc: "Pricing tiers, bulk ordering flows and member-portal UI with a headless CMS.",
        stack: "React · Next.js · TypeScript",
      },
    ],
  },
  {
    n: "02",
    org: "Accenture",
    clients: [
      {
        client: "Barclays",
        title: "Banking portal frontend",
        desc: "Fintech-grade React SPA with compliance-aware UI patterns, secure data handling and high-stakes form workflows.",
        stack: "React · TypeScript · GraphQL · A11y",
      },
      {
        client: "Intesa Sanpaolo",
        title: "Banking web application",
        desc: "Front-end for one of Europe’s largest banking groups.",
        stack: "Angular · TypeScript",
      },
    ],
  },
  {
    n: "03",
    org: "TCS",
    clients: [
      {
        client: "Tata Communications",
        title: "Enterprise web front-end",
        desc: "Responsive front-end development for Tata Communications.",
        stack: "Angular · HTML · CSS",
      },
    ],
  },
  {
    n: "04",
    org: "NIC",
    clients: [
      {
        client: "Govt. of Odisha",
        title: "Government websites",
        desc: "Where it began — designing and building public websites for the state, including the Odisha State Museum.",
        stack: "HTML · CSS · Responsive",
      },
    ],
  },
];

export const photos = [
  { src: "/images/field/common-jezebel.jpg", name: "Common Jezebel", id: "FN/01" },
  { src: "/images/field/striped-tiger.jpg", name: "Striped Tiger", id: "FN/02" },
  { src: "/images/field/common-crow.jpg", name: "Common Crow", id: "FN/03" },
  { src: "/images/field/swordtail.jpg", name: "Swordtail", id: "FN/04" },
  { src: "/images/field/great-eggfly.jpg", name: "Great Eggfly", id: "FN/05" },
  { src: "/images/field/bronzeback.jpg", name: "Bronzeback", id: "FN/06" },
  { src: "/images/field/white-on-jatropha.jpg", name: "White on jatropha", id: "FN/07" },
  { src: "/images/field/glassy-tiger.jpg", name: "Glassy Tiger", id: "FN/08" },
];

export const sketches = Array.from({ length: 9 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { src: `/images/sketches/sb-${n}.jpg`, id: `SB/${n}` };
});

export const story = [
  {
    label: "Sketching",
    since: "Class 3 →",
    word: "Observe.",
    text: "In Class 3, my uncle helped me draw a papaya, a bucket and a knife, and I discovered I could copy what I saw. Art ran in my family, including traditional wall painting in our village. Years later, a birthday sketch at Accenture got me learning seriously.",
  },
  {
    label: "Photography",
    since: "2015 →",
    word: "Wait.",
    text: "I bought my first DSLR and found my subject in the butterfly garden at Nandankanan. My brother Sushant taught me the camera. The butterflies taught me patience: don't chase; wait, then move in close.",
  },
  {
    label: "Technology",
    since: "E&TC → today",
    word: "Refine.",
    accent: true,
    text: "I studied Electronics and Telecommunication, then fell for HTML. A template I built got me into a startup; then government sites on NIC projects, including the Odisha State Museum; then responsive design, Angular and React at scale.",
  },
];

export const path = ["Publicis Sapient", "Accenture", "TCS", "NIC"];
export const currentEmployer = "Previously —";
