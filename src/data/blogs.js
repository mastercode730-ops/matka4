// src/data/blogs.js
// Editorial articles for matkasatta.biz (Matka Satta Biz)

export const BLOG_POSTS = [
  {
    slug: "india-online-gaming-rules-2026-explained",
    path: "/india-online-gaming-rules-2026-explained/",
    title:
      "India's Online Gaming Rules 2026: What the New Framework Says About Online Money Games",
    seoTitle:
      "India's Online Gaming Rules 2026: What the New Framework Says About Online Money Games",
    metaDescription:
      "India's Online Gaming Rules 2026 took effect on 1 May. Here is a concise guide to the framework, the Online Gaming Authority and the distinction the law makes.",
    primaryKeyword: "India online gaming rules 2026",
    supportingKeywords: [
      "Promotion and Regulation of Online Gaming Act 2025",
      "online money games India",
      "MeitY rules",
    ],
    searchIntent: "Informational / consumer awareness",
    category: "Editorial Article",
    author: "Matka Satta Biz Editorial Desk",
    publishedDate: "26 November 2026",
    publishedDateISO: "2026-11-26",
    updatedDate: "26 November 2026",
    updatedDateISO: "2026-11-26",
    readTime: "Quick read",
    image: "/images/matkasatta-biz-26-nov-2026.webp",
    imageAlt:
      "Official Indian government documents and legal papers on a desk",
    imageCaption:
      "The 2026 Rules operationalise India's Promotion and Regulation of Online Gaming Act, 2025.",
    excerpt:
      "India's Online Gaming Rules 2026 took effect on 1 May. Here is a concise guide to the framework, the Online Gaming Authority and the distinction the law makes.",
    sections: [
      {
        heading: "The rules came into force on 1 May 2026",
        paragraphs: [
          "MeitY announced the Promotion and Regulation of Online Gaming Rules, 2026 on 22 April 2026. The Rules came into force on 1 May and operationalise the Promotion and Regulation of Online Gaming Act, 2025.",
          "The framework creates a formal process for determining how an online game should be classified and establishes the Online Gaming Authority of India.",
        ],
      },
      {
        heading: "What does the framework cover?",
        paragraphs: [
          "The Act distinguishes between e-sports, online social games and online money games. The law prohibits the offering, operation, facilitation, advertisement and promotion of online money games, and addresses related financial transactions.",
          "The Rules describe how determinations are made, how certain games may be registered where required, and how user grievances and compliance matters are handled.",
        ],
      },
      {
        heading: "What should readers avoid assuming?",
        paragraphs: [
          "Do not assume that every website displaying a result or a record is automatically covered in the same way. Legal classification depends on the activity and facts, including whether stakes are paid, monetary winnings are expected and how the service is monetised.",
          "A result-information page should not be presented as proof that a separate gaming or money-based activity is lawful. Operators should obtain advice from a qualified Indian lawyer on their particular model.",
        ],
      },
      {
        heading: "The takeaway",
        paragraphs: [
          "The 2026 framework is a significant change for India's digital gaming sector. Anyone publishing information in this area should distinguish factual reporting from the offering, facilitation or promotion of prohibited money games.",
        ],
      },
    ],
    sources: [
      {
        label: "MeitY / PIB – Online Gaming Rules, 2026",
        url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254606&lang=1&reg=3",
      },
      {
        label: "India Code – Online Gaming Act, 2025",
        url: "https://www.indiacode.nic.in/bitstream/123456789/22148/1/a2025-32.pdf",
      },
    ],
    editorialNote:
      "Prepared from the cited sources available on 26 November 2026. This article is independent informational journalism and a general legal summary, not legal advice.",
  },
];

export function findBlogByPath(pathname) {
  const clean = (pathname || "").toLowerCase().replace(/^\/+|\/+$/g, "");
  const normalized = clean.startsWith("blog/") ? clean.slice(5) : clean;
  return BLOG_POSTS.find((post) => post.slug.toLowerCase() === normalized) || null;
}
