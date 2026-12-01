/**
 * Service + city landing pages for high-intent searches ("seo company in meerut", "website development company noida"…).
 * Each page has its own copy written for that service in that city: no shared template text, so none of them reads
 * as a doorway page. Rendered by src/components/LocalService.astro from the thin files in src/pages/.
 */
export interface LocalService {
  slug: string; service: string; city: 'Meerut' | 'Noida'; title: string; h1: [string, string]; description: string;
  intro: string; get: [string, string][]; why: string[]; topics: string[]; faqs: [string, string][];
}

export const localServices: LocalService[] = [
  {
    slug: 'seo-company-meerut', service: 'seo', city: 'Meerut',
    title: 'SEO Company in Meerut | Local SEO & Google Maps Ranking | VSM Marketing',
    h1: ['SEO company', 'in Meerut.'],
    description: 'SEO company in Meerut for local businesses: Google Maps ranking, Google Business Profile, technical SEO and content. Head office in Mangal Pandey Nagar. Free SEO audit.',
    intro: 'Most Meerut customers now find a shop, clinic or coaching centre by typing "near me" into Google. If you are not in the top three on the map for your category, those enquiries go to the business that is. We work from our head office in Mangal Pandey Nagar to get Meerut businesses onto that map and onto page one, with work you can check every month.',
    get: [
      ['Google Maps ranking', 'Business Profile categories, services, photos, posts and a weekly review routine for your Meerut listing.'],
      ['Local keywords', 'The words Meerut customers actually search, from "best sweets in Abu Lane" to "CBSE school near Shastri Nagar".'],
      ['Technical fixes', 'Speed, mobile, indexing and structured data so Google can read every page of your site.'],
      ['Monthly report', 'Rankings, map views, calls and direction requests, in plain language.'],
    ],
    why: ['Head office in Meerut: meet the people doing your SEO', 'Local SEO for shops, clinics, schools, hotels and showrooms', 'No long contracts: month-to-month', 'We also shoot the photos and reels your listing needs'],
    topics: ['Local SEO', 'Google Business Profile', 'Technical SEO', 'Keyword strategy'],
    faqs: [
      ['How long does SEO take for a Meerut business?', 'Google Maps improvements often show within 4–8 weeks. Organic page-one rankings for competitive keywords usually take 3–6 months of steady work.'],
      ['Do you guarantee the #1 position?', 'No honest agency can. We commit to the work and report the numbers every month: rankings, map views, calls and enquiries.'],
      ['Can you rank my Google Business Profile in Meerut?', 'Yes. Profile optimisation, weekly posts, photos and a review routine are the core of our local SEO work in Meerut.'],
    ],
  },
  {
    slug: 'seo-company-noida', service: 'seo', city: 'Noida',
    title: 'SEO Company in Noida | Technical & Local SEO Services | VSM Marketing',
    h1: ['SEO company', 'in Noida.'],
    description: 'SEO services in Noida for startups, B2B companies and local businesses: technical SEO, content, Google Maps and lead tracking. Office in Sector 63. Free SEO audit.',
    intro: 'Noida search results are crowded: IT companies, builders, clinics and D2C brands all compete for the same first page. Our team in Sector 63 builds SEO that holds up there, starting with a technical base, then pages written for the questions your buyers ask, and tracking that ties rankings to real enquiries.',
    get: [
      ['Technical SEO audit', 'Core Web Vitals, crawl errors, indexing, schema and site structure, fixed in priority order.'],
      ['B2B and service content', 'Service, industry and comparison pages written for decision-makers, not just for keywords.'],
      ['Local search for Noida sectors', 'Map rankings by sector and pin code, plus Greater Noida and Noida Extension.'],
      ['Lead tracking', 'GA4 and Search Console set up so you can see which searches turn into calls and forms.'],
    ],
    why: ['Office in H-207, Sector 63, Noida', 'Experience with B2B, IT services and manufacturers', 'Reports tied to leads, not just traffic', 'SEO and website development under one roof'],
    topics: ['Technical SEO', 'Keyword strategy', 'Local SEO', 'Google Business Profile'],
    faqs: [
      ['Do you do SEO for B2B companies in Noida?', 'Yes. We build service and industry pages for manufacturers, IT and service companies, and track which searches turn into enquiries.'],
      ['What does an SEO audit include?', 'Technical health, Core Web Vitals, indexing, on-page issues, competitor gaps and a 90-day plan. The first audit is free.'],
      ['Can we meet at your Noida office?', 'Yes. Our branch is at Office No. 102, First Floor, H-207, Sector 63, Noida.'],
    ],
  },
  {
    slug: 'website-development-company-meerut', service: 'web-development', city: 'Meerut',
    title: 'Website Development Company in Meerut | Fast, SEO-Ready Websites | VSM Marketing',
    h1: ['Website development', 'company in Meerut.'],
    description: 'Website development company in Meerut: business websites, e-commerce stores and landing pages that load fast, rank on Google and bring enquiries. Razorpay & WhatsApp ready.',
    intro: 'A Meerut business website has one job: turn a Google search or an Instagram tap into a call, a WhatsApp message or an order. We design and build websites in-house at our Meerut office, mobile-first, fast on Indian networks, SEO-ready from day one, and connected to WhatsApp, Razorpay and your CRM.',
    get: [
      ['Business websites', 'Clear service pages, local SEO, enquiry forms and click-to-WhatsApp on every page.'],
      ['E-commerce stores', 'Product catalogues, Razorpay and UPI payments, shipping and order alerts.'],
      ['Landing pages', 'One page, one offer, built to convert traffic from Meta and Google Ads.'],
      ['Speed and SEO built in', 'Compressed images, clean code, schema markup and Search Console from launch.'],
    ],
    why: ['Built in-house in Meerut, not outsourced', 'We write the copy and shoot the photos too', 'You own the domain, hosting and code', 'Support after launch, not a hand-off'],
    topics: ['Web design', 'E-commerce', 'Landing pages', 'Razorpay', 'Performance'],
    faqs: [
      ['How long does a website take?', 'A business website usually takes 2–4 weeks. E-commerce stores take 4–8 weeks, depending on products and integrations.'],
      ['Will my website rank on Google?', 'We build every site SEO-ready: speed, structure, schema and Search Console. Rankings then depend on content and ongoing SEO.'],
      ['Do I own the website?', 'Yes. The domain, hosting account and code are in your name.'],
    ],
  },
  {
    slug: 'website-development-company-noida', service: 'web-development', city: 'Noida',
    title: 'Website Development Company in Noida | Business & E-commerce Websites | VSM Marketing',
    h1: ['Website development', 'company in Noida.'],
    description: 'Website development in Noida for startups, B2B firms and retail brands: fast websites, e-commerce, landing pages and CRM integrations. Office in Sector 63.',
    intro: 'For Noida startups and B2B companies, the website is often the first sales call. Our Sector 63 team builds sites that explain what you do in seconds, load fast on any phone, and send every enquiry straight into your CRM or WhatsApp, so no lead sits in an inbox.',
    get: [
      ['Company and B2B websites', 'Service, industry and case-study pages that answer buyer questions and capture leads.'],
      ['Startup and product sites', 'Launch pages, pricing pages and waitlists that are easy to update.'],
      ['Integrations', 'Zoho, HubSpot, Google Sheets, WhatsApp, Razorpay and payment gateways.'],
      ['Analytics from day one', 'GA4 events, Search Console and conversion tracking set up before launch.'],
    ],
    why: ['Branch in H-207, Sector 63, Noida', 'Designers, developers and copywriters in one team', 'Websites that connect to your CRM', 'Optional SEO and ads after launch'],
    topics: ['Web design', 'Landing pages', 'Performance', 'E-commerce'],
    faqs: [
      ['Can you connect the website to our CRM?', 'Yes. We regularly connect forms to Zoho CRM, Google Sheets, WhatsApp and webhooks so every lead is saved.'],
      ['Do you build e-commerce sites in Noida?', 'Yes. Product catalogues, Razorpay/UPI payments, shipping and order notifications.'],
      ['How much does a website cost?', 'It depends on pages and features. Book a free call and we send a fixed quote within 48 hours.'],
    ],
  },
  {
    slug: 'social-media-marketing-agency-meerut', service: 'social-media', city: 'Meerut',
    title: 'Social Media Marketing Agency in Meerut | Reels, Shoots & Instagram Growth | VSM Marketing',
    h1: ['Social media agency', 'in Meerut.'],
    description: 'Social media marketing agency in Meerut: reels, in-store shoots, Instagram and Facebook management and content calendars, made by our in-house Meerut crew.',
    intro: 'Meerut buyers scroll Instagram before they visit a showroom, book a salon or choose a banquet hall. Our crew shoots inside your shop, scripts reels in the Hinglish your customers speak, and runs your pages every week, so your brand shows up where Meerut is already looking.',
    get: [
      ['Reels and in-store shoots', 'Our crew shoots at your location in Meerut, usually within the same week.'],
      ['Monthly content calendar', 'Reels, posts and stories planned around launches, festivals and offers.'],
      ['Page management', 'Posting, captions, hashtags, comments and DMs handled for you.'],
      ['Reports that matter', 'Reach, saves, profile visits and enquiries every month.'],
    ],
    why: ['Local shoots across Meerut city, Cantt and Modipuram', 'Meerut clients: Pushpdeep Collection, Hotel Quivira, KQ Salon', 'Hinglish scripts that sound like your customers', 'Plans from ₹12,000 a month, no lock-in'],
    topics: ['Reels strategy', 'Video production', 'Content calendar', 'Product shoots'],
    faqs: [
      ['How many reels do we get per month?', 'It depends on the plan; most Meerut brands start with 8–12 reels a month plus posts and stories.'],
      ['Do you come to our shop for shoots?', 'Yes. Our crew shoots at your location anywhere in and around Meerut.'],
      ['Do you also run ads?', 'Yes. We can boost the best reels with Meta Ads targeted to Meerut neighbourhoods.'],
    ],
  },
  {
    slug: 'social-media-marketing-agency-noida', service: 'social-media', city: 'Noida',
    title: 'Social Media Marketing Agency in Noida | Instagram, Reels & LinkedIn | VSM Marketing',
    h1: ['Social media agency', 'in Noida.'],
    description: 'Social media marketing agency in Noida for brands, startups and B2B: Instagram reels, LinkedIn content, shoots and community management from our Sector 63 team.',
    intro: 'In Noida, social media has to work for two audiences: local customers on Instagram, and decision-makers on LinkedIn. Our Sector 63 team plans both, shoots reels at your office or store, and writes LinkedIn posts that make founders and companies look as good as they are.',
    get: [
      ['Instagram reels and posts', 'Shot at your office, store or site, edited by our in-house team.'],
      ['LinkedIn for founders and B2B', 'Thought-leadership posts, company updates and carousels.'],
      ['Community management', 'Comments, DMs and reviews answered on time, in your brand voice.'],
      ['Paid boosts', 'Meta and LinkedIn ads targeted by Noida sector, job title or industry.'],
    ],
    why: ['Branch office in Sector 63, Noida', 'Shoots across Noida, Greater Noida and Ghaziabad', 'Instagram and LinkedIn under one plan', 'Ghaziabad client: Deesha Couture (3% → 22% engagement)'],
    topics: ['Reels strategy', 'Community management', 'Brand films', 'Content calendar'],
    faqs: [
      ['Do you manage LinkedIn for companies?', 'Yes. Company pages and founder profiles, with a monthly content plan.'],
      ['Can you shoot at our Noida office?', 'Yes. Our crew shoots across Noida, Greater Noida and Noida Extension.'],
      ['What does it cost?', 'Plans start at ₹12,000 + GST a month with no lock-in. Ad budget is separate.'],
    ],
  },
  {
    slug: 'app-development-company-meerut', service: 'software-development', city: 'Meerut',
    title: 'App & Software Development Company in Meerut | Custom CRM, Apps | VSM Marketing',
    h1: ['App & software development', 'in Meerut.'],
    description: 'Custom software and app development in Meerut: CRMs, billing and booking systems, dashboards and mobile apps built for how your business actually runs.',
    intro: 'Many Meerut businesses still run on registers, Excel and WhatsApp groups. We build simple software around how you already work: billing and stock for showrooms, admissions and fees for schools, bookings for salons and hotels, and dashboards that show the numbers you check every day.',
    get: [
      ['Custom CRM and billing', 'Leads, customers, invoices and follow-ups in one place.'],
      ['Booking and admission systems', 'For salons, hotels, clinics, schools and coaching centres.'],
      ['Mobile apps', 'Android and iOS apps for customers or your own staff.'],
      ['Automation', 'WhatsApp alerts, reports and reminders that run on their own.'],
    ],
    why: ['We run our own business on software we built', 'Meet the developers at our Meerut office', 'Built in phases: start small, add later', 'Training and support for your staff'],
    topics: ['CRM & dashboards', 'Booking systems', 'Mobile apps (PWA)', 'Automation'],
    faqs: [
      ['How much does custom software cost?', 'It depends on scope. We start with a free call, then send a fixed quote for a first version you can use quickly.'],
      ['Can you build an app for our customers?', 'Yes. Android and iOS apps, plus a web dashboard for your team.'],
      ['Will you train our staff?', 'Yes. Every project includes training and a support period after launch.'],
    ],
  },
  {
    slug: 'app-development-company-noida', service: 'software-development', city: 'Noida',
    title: 'App & Software Development Company in Noida | Web Apps, Dashboards | VSM Marketing',
    h1: ['App & software development', 'in Noida.'],
    description: 'Web app, mobile app and SaaS development in Noida: dashboards, internal tools, integrations and automation for startups and growing companies. Sector 63 team.',
    intro: 'Noida startups and growing companies often need software faster than a big IT firm can quote for it. Our Sector 63 team ships focused web apps, internal tools and mobile apps in short phases, so you can put a working version in front of users in weeks and improve it from real feedback.',
    get: [
      ['Web apps and SaaS MVPs', 'Login, dashboards, payments and admin panels, built to grow.'],
      ['Internal tools', 'Operations, HR, attendance and reporting tools that replace spreadsheets.'],
      ['Integrations and APIs', 'Zoho, Razorpay, WhatsApp, Google Workspace and custom APIs.'],
      ['Mobile apps', 'Android and iOS apps connected to the same backend.'],
    ],
    why: ['Branch in H-207, Sector 63, Noida', 'Short phases with a working version early', 'Design, development and marketing in one team', 'You own the code and the accounts'],
    topics: ['Web apps', 'Integrations', 'CRM & dashboards', 'Mobile apps (PWA)'],
    faqs: [
      ['Do you build MVPs for startups?', 'Yes. We scope a first version you can launch in weeks, then build in phases.'],
      ['Who owns the code?', 'You do. Code, hosting and accounts are set up in your name.'],
      ['Can you integrate with our existing tools?', 'Yes. We work with Zoho, Razorpay, WhatsApp Business API, Google Workspace and custom APIs.'],
    ],
  },
];
