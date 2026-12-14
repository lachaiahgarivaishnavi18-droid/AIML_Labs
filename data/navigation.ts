import type { NavigationGroup, SiteRoute } from "@/types/navigation";

export const routes = {
  home: { label: "Home", href: "/" },
  about: { label: "About Us", href: "/about" },
  solutions: { label: "Solutions", href: "/solutions", description: "Explore AI, analytics, automation, and software solutions." },
  services: { label: "Services", href: "/services" },
  industries: { label: "Industries", href: "/industries" },
  projects: { label: "Projects", href: "/projects" },
  contact: { label: "Contact Us", href: "/contact" },
  team: { label: "Our Team", href: "/team", description: "Meet the people behind AIML Labs" },
  leadership: { label: "Leadership", href: "/leadership", description: "Meet the leadership team" },
  culture: { label: "Our Culture", href: "/culture", description: "Explore how we work together" },
  mission: { label: "Our Mission & Vision", href: "/mission-vision", description: "Explore our purpose and direction" },
  timeline: { label: "Company Timeline", href: "/company-timeline", description: "Trace the company’s history" },
  why: { label: "Why Choose Us", href: "/why-choose-us", description: "Learn about our approach to delivery" },
  stack: { label: "Technology Stack", href: "/technology-stack", description: "Explore our tools and platforms" },
  ai: { label: "Artificial Intelligence", href: "/artificial-intelligence", description: "Explore AI solutions and applications" },
  ml: { label: "Machine Learning", href: "/machine-learning", description: "Explore predictive and learning systems" },
  data: { label: "Data Engineering", href: "/data-engineering", description: "Explore data pipelines and platforms" },
  cloud: { label: "Cloud Computing", href: "/cloud-computing", description: "Explore cloud architecture and delivery" },
  research: { label: "Research & Innovation", href: "/research-innovation", description: "Explore areas of technical research" },
  training: { label: "Training Programs", href: "/training", description: "Explore technical learning programs" },
  internships: { label: "Internship Opportunities", href: "/internships", description: "Find out about internships" },
  careers: { label: "Career Opportunities", href: "/careers", description: "Explore career paths and openings" },
  student: { label: "Student Projects", href: "/student-projects", description: "Explore applied learning projects" },
  workshops: { label: "Workshops", href: "/workshops", description: "Explore hands-on learning sessions" },
  placement: { label: "Placement Assistance", href: "/placement-assistance", description: "Learn about placement support" },
  blog: { label: "Blog & Insights", href: "/blog", description: "Read articles and perspectives" },
  studies: { label: "Case Studies", href: "/case-studies", description: "Explore project approaches and outcomes" },
  whitepapers: { label: "Whitepapers", href: "/whitepapers", description: "Browse in-depth technical papers" },
  faq: { label: "FAQs", href: "/faqs", description: "Find answers to common questions" },
  news: { label: "News & Updates", href: "/news", description: "Follow company announcements" },
  knowledge: { label: "Knowledge Hub", href: "/knowledge-hub", description: "Explore guides and learning resources" },
  partners: { label: "Our Partners", href: "/partners", description: "Explore company partnerships" },
  become: { label: "Become a Partner", href: "/become-a-partner", description: "Start a partnership conversation" },
  testimonials: { label: "Client Testimonials", href: "/testimonials", description: "Explore client perspectives" },
  engagement: { label: "Engagement Models", href: "/engagement-models", description: "Explore ways to work together" },
  quote: { label: "Get a Quote", href: "/get-a-quote" },
  proposal: { label: "Request a Proposal", href: "/request-proposal", description: "Share your project requirements" },
  enquiries: { label: "Business Enquiries", href: "/business-enquiries", description: "Contact the business team" },
  certifications: { label: "Certifications", href: "/certifications", description: "Find certification information" },
  profile: { label: "Company Profile", href: "/company-profile", description: "Find company information" },
  privacy: { label: "Privacy Policy", href: "/privacy-policy", description: "Find privacy information" },
  terms: { label: "Terms & Conditions", href: "/terms-and-conditions", description: "Find website terms of use" },
  cookies: { label: "Cookie Policy", href: "/cookie-policy", description: "Find information about cookies" },
  compliance: { label: "Compliance & Policies", href: "/compliance", description: "Find corporate policies" },
  support: { label: "Support", href: "/support" },
  gallery: { label: "Gallery", href: "/gallery" },
  downloads: { label: "Downloads", href: "/downloads" },
} as const satisfies Record<string, SiteRoute>;

export type RouteId = keyof typeof routes;

export const primaryNavigation = [
  "home", "about", "services", "industries", "projects", "more", "contact",
] as const satisfies readonly (RouteId | "more")[];

export const moreNavigation = [
  { id: "company", label: "Company", items: ["team", "leadership", "culture", "mission", "timeline", "why", "profile"] },
  { id: "technology", label: "Technology", items: ["stack", "ai", "ml", "data", "cloud", "research"] },
  { id: "careers", label: "Training & Careers", items: ["training", "internships", "careers", "student", "workshops", "placement"] },
  { id: "resources", label: "Resources", items: ["blog", "studies", "whitepapers", "faq", "news", "knowledge"] },
  { id: "business", label: "Business", items: ["partners", "become", "testimonials", "engagement", "proposal", "enquiries"] },
  { id: "corporate", label: "Corporate", items: ["certifications", "privacy", "terms", "cookies", "compliance", "downloads"] },
] as const satisfies readonly NavigationGroup<RouteId>[];

export const quoteNavigation = routes.quote;
