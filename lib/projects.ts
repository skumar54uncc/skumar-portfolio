export type ProjectLink = {
  label: string;
  url: string;
  /** Optional banner image path (e.g. /projects/banners/commentmail.png) */
  banner?: string;
};

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  category: string;
  tags: string[];
  featured: boolean;
  summary: string;
  problem: string;
  context: string;
  role: string;
  tools: string[];
  approach: string;
  execution: string;
  outcomes: string;
  challenges?: string;
  lessons?: string;
  nextSteps?: string;
  /** Date range, e.g. "Mar 2026 – Mar 2026" */
  period?: string;
  /** Institution or org, e.g. "University of North Carolina at Charlotte" */
  associatedWith?: string;
  /** External links (Chrome Web Store, GitHub, live app, etc.) */
  links?: ProjectLink[];
  /** Main banner image path for the project (e.g. /projects/banners/commentmail.png) */
  banner?: string;
};

export const projects: Project[] = [
  {
    slug: "commentmail-linkedin",
    title: "CommentMail for LinkedIn (Chrome Extension)",
    oneLiner:
      "Chrome extension that helps recruiters and professionals collect email addresses from LinkedIn post comments, with deduplication and CSV export for outreach workflows.",
    category: "Product & Tools",
    tags: ["Chrome Extension", "Data Extraction", "LinkedIn", "JavaScript", "CSV Export"],
    featured: true,
    period: "Mar 2026 – Mar 2026",
    summary:
      "Built CommentMail, a Chrome extension that helps recruiters and professionals collect email addresses that people have publicly shared in LinkedIn post comments. The extension scans comments (with an option to include replies), deduplicates results so each email appears once, and exports everything to a clean CSV for outreach workflows. It runs locally in the browser for privacy, with no external servers or data collection.",
    problem:
      "Recruiters and professionals needed a reliable way to collect publicly shared email addresses from LinkedIn discussions without manual copying and without sending data to third-party servers.",
    context:
      "Side project focused on recruiter and professional workflow; privacy-first, local-only processing.",
    role:
      "Designed and built the extension end-to-end: content scripts, side-panel UI, deduplication logic, and CSV export.",
    tools: ["JavaScript", "Chrome Extension APIs", "DOM APIs", "CSV generation"],
    approach:
      "Defined scope around public comments only and local processing → designed side-panel UX → implemented scan, dedupe, and export → tested with real LinkedIn pages.",
    execution:
      "Delivered a working extension that scans comments (and optional replies), deduplicates emails, and exports to CSV. Runs entirely in the browser with no external servers or data collection.",
    outcomes:
      "Faster, privacy-preserving way to collect publicly shared emails from LinkedIn for outreach workflows; demonstrates browser extension development and responsible data handling.",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/commentmail-for-linkedin/llkmlhbjacblomdljiomfjffmfphnokf",
        banner: "/projects/banners/commentmail.png",
      },
    ],
    banner: "/projects/banners/commentmail.png",
  },
  {
    slug: "link-extractor-csv",
    title: "Link Extractor to CSV – IR LinkExtract",
    oneLiner:
      "Chrome extension that extracts and exports hyperlinks from webpages to CSV, with region-based capture, auto-refresh detection, and dark mode UI.",
    category: "Product & Tools",
    tags: ["Chrome Extension", "JavaScript", "DOM", "CSV", "Data Extraction"],
    featured: true,
    period: "Jul 2025 – Jul 2025",
    summary:
      "Built a Chrome extension that extracts and exports hyperlinks from webpages to CSV with a focus on dynamic sites. Features region-based link capture, auto-refresh link detection, one-click copy/download CSV, and domain blocklist filtering. Designed with privacy in mind: local-only processing, no tracking, minimal permissions (activeTab).",
    problem:
      "Users needed to extract links from web pages (including dynamic content) and get them into a structured format (CSV) for analysis or workflows, without sending data off-device.",
    context:
      "Side project; emphasis on dynamic pages and privacy.",
    role:
      "Designed and implemented the extension: link extraction logic, UI, filters, and export.",
    tools: ["JavaScript", "Chrome Extension APIs", "DOM", "MutationObserver"],
    approach:
      "Identified pain points with dynamic content and link collection → designed local-only pipeline → added region and blocklist options → built dark mode UI.",
    execution:
      "Delivered extension with region-based capture, auto-refresh link detection, one-click CSV copy/download, domain blocklist, and dark mode. Local-only processing, minimal permissions.",
    outcomes:
      "Reliable link extraction from dynamic sites; clean CSV output; demonstrates browser extension development, UI/UX, and DOM event handling.",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/link-extractor-to-csv-%E2%80%93-i/ibnbjdggdknldigniajononhgfdpcmil",
        banner: "/projects/banners/link-extractor.png",
      },
    ],
    banner: "/projects/banners/link-extractor.png",
  },
  {
    slug: "web-to-pdf-conversion",
    title: "Automated Web-to-PDF Conversion App",
    oneLiner:
      "Full-stack Python Flask app that processes dynamic websites, extracts links from Google Docs/DOCX/PDFs, and converts content to PDFs with lazy loading and JavaScript execution.",
    category: "Automation & Workflows",
    tags: ["Python", "Flask", "PDF", "Web Scraping", "DigitalOcean"],
    featured: true,
    period: "Jun 2025 – Jun 2025",
    summary:
      "Built a full-stack Python Flask application that processes dynamic websites, handles Cloudflare protection, extracts links from Google Docs/DOCX/PDFs, and converts content to PDFs with lazy loading and JavaScript execution. Designed an intuitive frontend with real-time progress, CSV/ZIP export, and custom domain deployment on DigitalOcean.",
    problem:
      "Users needed to turn dynamic web content and documents into PDFs reliably, with support for JavaScript-rendered pages and link extraction from common doc formats.",
    context:
      "Side project; deployed on DigitalOcean with custom domain.",
    role:
      "Designed and built the full stack: backend processing, frontend with progress and export, and deployment.",
    tools: ["Python", "Flask", "headless browser / JS execution", "PDF generation", "DigitalOcean"],
    approach:
      "Defined pipeline (fetch → execute JS → extract links / convert to PDF) → built Flask API and frontend → added Cloudflare handling and export options → deployed.",
    execution:
      "Delivered app with dynamic site processing, Cloudflare handling, link extraction from Docs/DOCX/PDF, PDF conversion with lazy loading and JS execution, real-time progress, CSV/ZIP export, and DigitalOcean deployment.",
    outcomes:
      "Single place to convert web and document content to PDF with control over JS and links; demonstrates full-stack development and deployment.",
    links: [
      {
        label: "GitHub - skumar54uncc/Web2PDF",
        url: "https://github.com/skumar54uncc/Web2PDF",
        banner: "/projects/banners/web2pdf-github.png",
      },
      { label: "Live Page", url: "#", banner: "/projects/banners/web2pdf-page.png" },
    ],
    banner: "/projects/banners/web2pdf-page.png",
  },
  {
    slug: "charlotte-workforce-housing-tableau",
    title: "Charlotte's Workforce & Housing Story: Trends & Insights (Tableau Dashboard)",
    oneLiner:
      "Interactive Tableau dashboard for employment, housing, and livability metrics in Charlotte, with geospatial maps and scatter plots for data-driven urban planning.",
    category: "Dashboards & Analytics",
    tags: ["Tableau", "Data Visualization", "Geospatial", "Urban Analytics"],
    featured: true,
    period: "Mar 2025 – Mar 2025",
    associatedWith: "University of North Carolina at Charlotte",
    summary:
      "Created an interactive Tableau dashboard as part of a classroom competition focused on visualizing employment, housing, and livability metrics in Charlotte. The project integrates geospatial maps and scatter plots to analyze trends in job access, education, income, crime rates, and housing affordability. Designed to support data-driven decision-making for urban development and policy planning. Emphasized accessibility and insight through intuitive color encoding, filters, and comparative benchmarks.",
    problem:
      "Stakeholders needed a clear, interactive view of workforce and housing trends in Charlotte to inform urban development and policy.",
    context:
      "Classroom competition at UNC Charlotte; focus on urban metrics and accessibility.",
    role:
      "Designed and built the dashboard: data integration, geospatial and scatter views, filters, and benchmarks.",
    tools: ["Tableau", "geospatial visualization", "scatter plots", "filters and benchmarks"],
    approach:
      "Identified key metrics and data sources → designed map and chart views → added filters and color encoding → refined for clarity and accessibility.",
    execution:
      "Delivered interactive dashboard with geospatial maps and scatter plots for job access, education, income, crime, and housing affordability; intuitive encoding and filters for decision-making.",
    outcomes:
      "Clear visual story for Charlotte workforce and housing; supports data-driven urban planning; competition project demonstrating Tableau and design for insight.",
    links: [
      {
        label: "Tableau Dashboard",
        url: "https://public.tableau.com/app/profile/shailesh.kumar5768/viz/MiniCompetitionNew/Story2",
        banner: "/projects/banners/charlotte-tableau.png",
      },
    ],
    banner: "/projects/banners/charlotte-tableau.png",
  },
  {
    slug: "3mt-participation-dashboard-tableau",
    title: "3MT Participation Dashboard (2019–2025): Trends & Insights — Tableau Dashboard",
    oneLiner:
      "Interactive Tableau dashboard analyzing 3MT participation trends (2019–2025) by program, degree level, and college, supporting data-driven reporting for graduate leadership.",
    category: "Dashboards & Analytics",
    tags: ["Tableau", "Graduate Analytics", "Trend Analysis", "Dashboards"],
    featured: true,
    period: "2025",
    associatedWith: "University of North Carolina at Charlotte",
    summary:
      "Built an interactive Tableau analytics dashboard to support presentations to Deans across departments, analyzing 3MT participation trends from 2019–2025. The dashboard focuses on participation by program, degree level, and college, with multi-year trend views that make it easy for leadership to compare growth and participation across segments.",
    problem:
      "Graduate program stakeholders needed a clear way to understand participation patterns in the 3MT competition over multiple years, to inform outreach, program support, and future planning.",
    context:
      "Analytics initiative to summarize 3MT (Three Minute Thesis) participation data for presentations to Deans and graduate program leadership.",
    role:
      "Designed and built the Tableau dashboard: data preparation, metric definitions, comparative views across years, and presentation-friendly layouts for leadership discussions.",
    tools: ["Tableau", "trend analysis", "comparative dashboards", "graduate program analytics"],
    approach:
      "Aggregated participation data from 2019–2025 → modeled metrics by program, degree level, and college → designed comparative and year-over-year views → refined visuals for clear storytelling in presentations to Deans.",
    execution:
      "Delivered an interactive dashboard that allows stakeholders to slice participation by program, college, and degree level, with multi-year trend lines and comparative views tailored for leadership review sessions.",
    outcomes:
      "Identified participation patterns, top contributing programs and colleges, and the Master’s vs Doctoral mix (496 total participants: 303 Doctoral, 193 Master’s), enabling data-driven reporting and planning for graduate program stakeholders.",
    links: [
      {
        label: "Tableau Dashboard",
        url: "https://public.tableau.com/app/profile/shailesh.kumar5768/viz/Book1_17616788193180/Dashboard1?publish=yes",
        banner: "/projects/banners/3mt-dashboard.png",
      },
    ],
    banner: "/projects/banners/3mt-dashboard.png",
  },
  {
    slug: "dynamic-hr-dashboard-powerbi",
    title: "Dynamic HR Dashboard in Power BI",
    oneLiner:
      "Power BI dashboard for a 1,400-employee company, providing interactive HR analytics and visual insights to support strategic planning and decision-making.",
    category: "Dashboards & Analytics",
    tags: ["Microsoft Power BI", "HR Analytics", "Dashboards", "Data Visualization"],
    featured: true,
    period: "Aug 2023 – Sep 2023",
    associatedWith: "Pacific University Udaipur",
    summary:
      "Developed a Dynamic HR Dashboard using Power BI for a company with 1,400 employees, providing clear, interactive insights through various filters and conditions to enhance decision-making. Created a tool that streamlined HR analytics, offering visual insights into employee data and supporting strategic planning.",
    problem:
      "HR and leadership needed a single, interactive view of employee data to support planning and decisions.",
    context:
      "Project in association with Pacific University Udaipur; company with 1,400 employees.",
    role:
      "Designed and built the Power BI dashboard: data model, visuals, filters, and KPIs.",
    tools: ["Microsoft Power BI", "data modeling", "dashboards", "HR metrics"],
    approach:
      "Defined HR metrics and dimensions → connected and modeled data → built interactive reports with filters and visuals → aligned with decision-making needs.",
    execution:
      "Delivered Power BI dashboard with filters and conditions for 1,400-employee dataset; visual insights into employee data; streamlined HR analytics for strategic planning.",
    outcomes:
      "Single source of truth for HR analytics; faster, data-driven decisions; demonstrates Power BI and dashboard design.",
    links: [
      { label: "Project Report", url: "https://drive.google.com/drive/folders/1ee6UHb3-maaGvBCbO55psT9pt2S2vkBu?usp=sharing", banner: "/projects/banners/powerbi-hr-dashboard.png" },
    ],
    banner: "/projects/banners/powerbi-hr-dashboard.png",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getCategories(): string[] {
  const cats = new Set(projects.map((p) => p.category));
  return Array.from(cats);
}
