// Portfolio data and content
export const siteConfig = {
  name: "Perpetual Asogwa",
  title: "Software Engineer | Technical Writer",
  email: "perpetualuchechukwu808@gmail.com",
  phone: "+234 (913) 660-1904",
  location: "Enugu, Nigeria",
  social: {
    github: "https://github.com/Uche44",
    linkedin: "https://linkedin.com/in/perpetual-asogwa",
    twitter: "https://twitter.com/perpetualuchec5",
    medium: "https://medium.com/@perpetualuchechukwu808",
    youtube: "https://www.youtube.com/@Perpetual_dev",
    instagram: "https://www.instagram.com/perpetualuc5/",
  },
};

export const navItems = [
  { id: "home", label: "Home", icon: "Home" },
  { id: "about", label: "About Me", icon: "User" },
  { id: "portfolio", label: "Portfolio", icon: "Briefcase" },
  { id: "blog", label: "Blog", icon: "FileText" },
  { id: "highlights", label: "Highlights", icon: "Trophy" },

  // { id: "testimonials", label: "Testimonials", icon: "MessageSquare" },
  { id: "contact", label: "Contact", icon: "Mail" },
] as const;

export const skills = [
  {
    title: "Frontend Engineering",
    description:
      "Building responsive, accessible interfaces with React, Next.js, and modern CSS frameworks.",
    icon: "Monitor",
  },
  {
    title: "Backend Engineering",
    description:
      "Designing and implementing scalable APIs with Python and it's frameworks.",
    icon: "Server",
  },
  {
    title: "Systems Design",
    description:
      "Designing secure, scalable, fault-tolerant systems: ",
    icon: "Database",
  },
  {
    title: "Technical Writing",
    description:
      "Writing articles on system design, networking, and backend engineering that break down how things work.",
    icon: "PenLine",
  },
];

export const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "+", label: "Projects Done" },
  { value: 600, suffix: "+", label: "GitHub Commits" },
  { value: 5, suffix: "", label: "Articles Written" },
  { value: 30, suffix: "+", label: "Open Source Contributions" },
];

export const blogPosts = [
  {
    id: 1,
    title: "TCP vs UDP",
    excerpt:
      "A look at how TCP and UDP differ, and when to choose each when designing networked systems.",
    image: "/blog/tcp-udp.webp",
    date: "May 1, 2026",
    tags: ["Networking", "TCP", "UDP", "Systems Design"],
    readTime: "4 min read",
    url: "https://medium.com/@perpetualuchechukwu808/tcp-vs-udp-38486d471615",
  },
  {
    id: 2,
    title: "Scaling, Load Balancers and Single Points of Failure",
    excerpt:
      "How applications handle growth: vertical vs horizontal scaling, why a single server is a single point of failure, and how load balancers and their algorithms spread traffic.",
    image: "/blog/sys.webp",
    date: "Nov 16, 2026",
    tags: ["System Design", "Scaling", "Load Balancing"],
    readTime: "3 min read",
    url: "https://www.linkedin.com/feed/update/urn:li:share:7528201699895906304",
  },
  {
    id: 3,
    title:
      "I Asked My Agent for Notifications. It Gave Me a Server Cost Problem.",
    excerpt: "A dive in to Server Sent Events and a teeny bit of Polling",
    image: "/blog/sse.webp",
    date: "Dec 28, 2025",
    tags: ["Software Engineering", "Server Sent Events", "Polling"],
    readTime: "5 min read",
    url: "https://medium.com/@perpetualuchechukwu808/i-asked-my-agent-for-notifications-it-gave-me-a-server-cost-problem-96b9ed257e04",
  },
  {
    id: 4,
    title: "What I Learned Building a Caching Proxy Server from Scratch",
    excerpt:
      "Building a caching proxy server is a great way to learn about caching strategies and system design. It's a fun project that can help you understand how the web works under the hood.",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop",
    date: "March 10, 2026",
    tags: ["FastAPI", "Cache", "Systems Design", "Web Development"],
    readTime: "4 min read",
    url: "https://medium.com/@perpetualuchechukwu808/what-i-learned-building-a-caching-proxy-server-from-scratch-17a29deedb0f",
  },
  {
    id: 5,
    title: "The Browser's Same-Origin Policy",
    excerpt:
      "The Same-Origin Policy (SOP) is a fundamental security mechanism in web browsers that restricts how documents or scripts loaded from one origin can interact with resources from another origin. It is a critical concept for frontend developers to understand, as it governs how web applications can fetch and exchange data across different domains, protocols, and ports.",
    image: "/blog/sop.webp",
    date: "Dec 28, 2025",
    tags: ["Web Security", "Browser", "Same-Origin Policy"],
    readTime: "5 min read",
    url: "https://dev.to/perpetual_uche/the-browsers-same-origin-policy-k5g",
  },
];

export const projects = [
  {
    id: 7,
    title: "Flow",
    description:
      "A commerce platform for Nigerian merchants to set up an online store, take secure Naira payments, and manage orders, stock and delivery from one dashboard.",
    image: "/projects/flow.webp",
    category: ["fullstack"],
    tags: ["Fullstack", "Payments", "E-commerce"],
    githubPrivate: true,
    live: "https://getflow.com.ng",
  },
  {
    id: 8,
    title: "OluOra",
    description:
      "A platform built for creators, that turns the commens on their videos in to content strategy.",
    image: "/projects/oluora.webp",
    category: ["fullstack"],
    tags: ["Fullstack", "Startup", "Creators"],
    githubPrivate: true,
    live: "https://useoluora.xyz",
    demo: "https://youtu.be/Lyfptx9dc_M?si=nNIkdQXr6TU7Xx9S",
  },
  {
    id: 1,
    title: "MiriTankr",
    description:
      "A Digital Platform for Verified Water Delivery and Source Traceability in Enugu State",
    image: "/projects/miritankr.webp",
    category: ["fullstack"],
    tags: [
      "Nextjs",
      "Fastapi",
      "PayStack",
      "Typescript",
      "Tailwindcss",
      "PostgreSQL",
      "JWT",
    ],
    github: "https://github.com/Uche44/miritankr",
    live: "https://miritankr.vercel.app/",
    demo: "https://www.youtube.com/watch?v=Hy8oHXE292Y",
  },
  {
    id: 2,
    title: "UniTrack",
    description:
      "A university platform that streamlines final year project management, supervision and reporting between students, their supervisors and departmental admin.",
    image: "/projects/unitrack.webp",
    category: ["fullstack", "frontend", "backend"],
    tags: [
      "React",
      "Typescript",
      "Django",
      "TailwindCSS",

      "PostgreSQL",
      "JWT",
      "Zustand",
    ],
    github: "https://github.com/Uche44/unitrack-frontend",
    live: "https://unitrack-two.vercel.app/",
  },
  {
    id: 3,
    title: "QIE Reputation",
    description: "A reputation and Talent Layer for the QIE Ecosystem",
    image: "/projects/qie.webp",
    category: ["web3", "fullstack", "frontend", "backend"],
    tags: [
      "Nextjs",
      "Prisma",
      "Viem",
      "Typescript",
      "Tailwindcss",
      "PostgreSQL",
    ],
    github: "https://github.com/Uche44/q-rep",
    live: "https://qie-reputation.vercel.app/",
    demo: "https://www.youtube.com/watch?v=rDCpcwx8W2k&t=195s",
  },
  {
    id: 4,
    title: "Mentor Connect",
    description: "A mentorship platform for students and professionals",
    image: "/projects/mentor.webp",
    category: ["fullstack"],
    tags: ["HTML", "CSS", "Javascript", "json server"],
    github: "https://github.com/Uche44/MentorConnect",
    live: "https://mentor-connect-ochre-six.vercel.app/index.html",
  },
  {
    id: 5,
    title: "DialExperts",
    description:
      "A micro-consultation platform that connects users with verified experts across any field for short, pay-per-minute calls",
    image: "/projects/dialexpert.webp",
    category: ["fullstack", "frontend", "backend", "web3"],
    tags: [
      "Nextjs",
      "Solana Wallet Adapter",
      "Prisma",
      "PostgreSQL",
      "Tailwindcss",
      "Typescript",
    ],

    github: "https://github.com/Uche44/dial-experts",
    live: "https://dial-experts-seven.vercel.app/",
    // demo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 6,
    title: "Stellar Agentpay Protocol",
    description:
      "A landing page for the stellar agentpay protocol that fully communicates their goals, services and values.",
    image: "/projects/agent.webp",
    category: ["frontend", "web3"],
    tags: ["Nextjs", "Typescript", "TailwindCSS"],
    github: "https://github.com/Uche44/stellar-agentpay-protocol",
    live: "https://agentpay-protocol-gamma.vercel.app/",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CTO at TechStart",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    content:
      "Alex delivered exceptional work on our platform. His attention to detail and technical expertise made our project a success.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Park",
    role: "Product Manager at InnovateCo",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content:
      "Working with Alex was a game-changer. He understood our vision and translated it into a beautiful, functional product.",
    rating: 5,
  },
];

export const portfolioFilters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Fullstack" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "web3", label: "web3" },
] as const;

export type HighlightType = "linkedin" | "youtube" | "tweet"

export interface Highlight {
  id: number
  type: HighlightType
  label: string
  title: string
  /** LinkedIn: embed URL. YouTube: video id. Tweet: status id. */
  embed: string
  /** Link to the original post, used as a fallback if the embed is blocked. */
  url: string
  /** LinkedIn only: iframe height in px. */
  height?: number
}

export const highlights: Highlight[] = [
  {
    id: 3,
    type: "youtube",
    label: "Media",
    title: "Interview session with Behind the Buidl Founder stories",
    embed: "jiG1eqjdJAM",
    url: "https://www.youtube.com/watch?v=jiG1eqjdJAM",
  },
  {
    id: 4,
    type: "tweet",
    label: "Media",
    title: "Told my Founder Stories with Danny Amara",
    embed: "2129889113566335232",
    url: "https://x.com/apostleofdesign/status/2129889113566335232",
  },
  {
    id: 5,
    type: "linkedin",
    label: "Win",
    title: "Winner, Wema Hackaholics Startup pitch Competiton, Enugu Edition (Women Led Category)",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7517553288607793152?collapsed=1",
    url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7517553288607793152",
    height: 627,
  },
  {
    id: 6,
    type: "linkedin",
    label: "Founder",
    title: "Accepted in to the iDICE Founders Lab Program",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7504271317362380800?collapsed=1",
    url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7504271317362380800",
    height: 627,
  },
  {
    id: 2,
    type: "linkedin",
    label: "Leadership",
    title: "Technical Lead, GDGoC UNN, 2025-2026",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7500590539340185600?collapsed=1",
    url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7500590539340185600",
    height: 627,
  },
  {
    id: 1,
    type: "tweet",
    label: "Leadership",
    title: "Frontend Lead, SheCodes Africa UNN, 2024-2025",
    embed: "1863518907073433881",
    url: "https://x.com/perpetualuchec5/status/1863518907073433881",
  },
]
