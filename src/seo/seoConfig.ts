// Page-wise title, description & keywords. Add a new page here and it is picked up automatically.
// Source: "Meta Tags.docx". `h1` is kept for reference (the heading to use on that page).
export interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  h1?: string;
}

export const DEFAULT_SEO: SeoData = {
  title: "Best Matrimonial Sites in Australia | Indian Matrimonial Sites",
  description: "Explore trusted Indian matrimonial sites in Australia with Wedlock. Discover genuine profiles, meaningful matches and community-based matchmaking. Join free today!",
  keywords: "Best Matrimonial Sites, Indian Matrimonial Sites, Best Matrimonial Sites Australia",
  h1: "Best Matrimonial Sites - Find Your Life Partner with Wedlock",
};

export const SEO_BY_PATH: Record<string, SeoData> = {
  "/": DEFAULT_SEO,
  "/services": { title: "Online Matrimony Sites | Indian Matrimony Australia", description: "Explore Wedlock's matrimonial services in Australia. Discover compatible life partners through Indian matrimony, personalised matchmaking and meaningful connections.", keywords: "Online Matrimony Sites, Indian Matrimony Australia, Marriage Bureau Australia", h1: "Matrimonial Services in Australia" },
  "/about-us": { title: "About Wedlock | Marriage Partner in Australia Online", description: "Learn about Wedlock, an Australian matrimonial platform helping individuals find compatible life partners through genuine profiles, cultural values and meaningful connections.", h1: "About Wedlock – Connecting Hearts Across Australia" },
  "/mission": { title: "Our Mission | Online Matchmaking in Australia", description: "Discover Wedlock's mission to make Indian matrimony in Australia more meaningful by helping individuals find compatible life partners through genuine connections.", h1: "Our Mission – Connecting Hearts Through Trusted Matrimony Sites in Australia" },
  "/advice": { title: "Australian Matrimonial Sites | Australian Matrimony", description: "Explore expert matrimonial advice, marriage tips and relationship guidance from Wedlock. Get helpful insights for finding a compatible life partner in Australia.", h1: "Matrimonial Advice – Helpful Guidance for Finding Your Life Partner" },
  "/subscription-tiers": { title: "Free Matrimonial Sites in Australia | Matchmaker Australia", description: "Explore Wedlock's matrimonial membership plans in Australia. Compare subscription options, discover membership benefits and choose a plan to find your life partner.", h1: "Matrimonial Membership Plans & Pricing in Australia" },
  "/contact-us": { title: "Contact Wedlock | Wedding Website in Australia", description: "Get in touch with Wedlock for enquiries about Indian matrimonial services in Australia. Contact our team for support, membership and matchmaking assistance.", h1: "Contact Wedlock – We're Here to Help" },
  "/safety": { title: "Australia Matrimony Websites| Matrimony Sites Online", description: "Discover Wedlock's safety guidelines for online matrimony in Australia. Learn about profile security, privacy protection and safe ways to connect with potential life partners.", h1: "Your Safety Matters – Safe and Secure Matrimony with Wedlock" },
  "/privacy-policy": { title: "Privacy Policy | Data Protection & Privacy", description: "Read Wedlock's Privacy Policy to understand how we collect, use, store and protect your personal information when using our matrimonial platform in Australia.", h1: "Privacy Policy – Wedlock Australia" },
  "/terms-conditions": { title: "Terms & Conditions | Wedlock Matrimonial Platform Australia", description: "Read Wedlock's Terms and Conditions to understand the rules, user responsibilities, membership policies and guidelines for using our matrimonial platform in Australia.", h1: "Terms and Conditions – Wedlock Australia" },
  "/cookies-policy": { title: "Cookies Policy | Website Privacy & Cookies", description: "Learn how Wedlock uses cookies and tracking technologies to improve website functionality, enhance user experience and manage privacy preferences on our platform.", h1: "Cookies Policy – Wedlock Australia" },
  "/community-guidelines": { title: "Community Guidelines | Safe Matrimonial Community", description: "Explore Wedlock's community guidelines to understand user responsibilities, respectful behaviour, genuine profiles and safe interactions on our matrimonial platform in Australia.", h1: "Community Guidelines – Building a Respectful Matrimonial Community" },
  "/help": { title: "Help & Support | Wedlock Matrimonial Platform Australia", description: "Need help with Wedlock? Find assistance with your matrimonial account, membership plans, profile management and other questions about our platform in Australia.", h1: "Wedlock Help & Support – We're Here to Assist You" },
  "/blogs": { title: "Matrimonial Blogs Australia | Marriage Tips & Advice", description: "Explore Wedlock's matrimonial blogs for Indian marriage tips, relationship advice, matchmaking insights and helpful guidance on finding your life partner in Australia.", h1: "Matrimonial Blogs – Marriage Tips, Relationship Advice & Matchmaking Insights" },
  "/faqs": { title: "Matrimonial Questions & Answers | Indian Matrimony", description: "Explore common matrimonial questions and answers on Wedlock. Get helpful insights about Indian matrimony, marriage compatibility and finding a life partner in Australia.", h1: "Matrimonial Questions & Answers – Helpful Guidance for Finding Your Life Partner" },
  "/plan": { title: "Membership Plans | Wedlock", description: "Compare the Standard, Premium and Exclusive plans on Wedlock." },
  "/exclusive": { title: "Exclusive Matching | Wedlock", description: "Premium, hand-picked matchmaking with the Wedlock Exclusive plan." },
  "/child-safety-policy": { title: "Child Safety Policy | Wedlock", description: "Wedlock's child safety standards." },
  "/login": { title: "Login | Wedlock", description: "Log in to your Wedlock account." },
};

// Private / account pages: shown with the default text but hidden from search engines.
export const NOINDEX_PREFIXES = [
  "/login", "/user-dashboard", "/profile", "/chat", "/chats", "/register", "/questions",
  "/create-password", "/forgot-password", "/change-password", "/verification",
  "/verify-otp", "/photoupload", "/personal-details", "/location-details",
  "/other-details", "/qualification-details", "/success", "/sucessfull",
  "/Payment-Success", "/cancel", "/suspended", "/delete-account",
];
