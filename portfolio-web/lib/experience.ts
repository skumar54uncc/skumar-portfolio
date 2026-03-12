export type ExperienceEntry = {
  id: string;
  company: string;
  title: string;
  period: string;
  location: string;
  highlights: string[];
  major?: boolean; // shown on home page
  /** Logo filename in public/experience/ (e.g. "unc-charlotte-cgll.png" or "internet-removals.jpg") */
  logo?: string;
  /** Optional 1–3 line summary used on the home page instead of bullets */
  homeSummary?: string;
};

export const experiences: ExperienceEntry[] = [
  {
    id: "unc-cgll-global-niner",
    company: "UNC Charlotte Center for Graduate Life and Learning",
    title: "Global Niner",
    period: "May 2025 – Present",
    location: "Charlotte, NC",
    major: true,
    logo: "unc-charlotte-cgll.jpg",
    homeSummary:
      "At CGLL I’ve become the go‑to person for untangling manual graduate‑program workflows—using Python, Google Apps Script, and SQL‑backed dashboards to automate roughly **90%** of Graduate Life Ambassador operations and keep data flowing cleanly across CGLL, ISSO, and student partners.",
    highlights: [
      "Led the design and deployment of scalable automation and reporting systems using Python, Google Apps Script, SQL-backed metrics pipelines, and analytics tools to support large-scale graduate and international programs.",
      "Automated ~90% of Graduate Life Ambassador operations, significantly reducing manual effort while improving reliability, consistency, and execution across communications, events, and workflows.",
      "Partnered cross-functionally with CGLL, ISSO, and student organizations to manage programs, marketing initiatives, and stakeholder communications.",
      "Applied data analysis and visualization to evaluate program performance and decision outcomes, including end-to-end analysis of 3MT scoring data and development of Tableau dashboards to identify patterns, rank candidates, and improve fairness and consistency.",
    ],
  },
  {
    id: "unc-cci-comms",
    company: "UNC Charlotte College of Computing and Informatics",
    title: "Communications Assistant",
    period: "November 2024 – August 2025",
    location: "Charlotte, NC",
    major: true,
    logo: "unc-charlotte-cci.jpg",
    highlights: [
      "Contributed to CCI's communications and outreach by developing and editing content for social media (Instagram, LinkedIn), newsletters, and the college website.",
      "Managed social media interactions to strengthen online community engagement and support brand visibility.",
      "Maintained and updated WordPress websites using basic HTML; collaborated on event planning and professional email campaigns.",
      "Designed the official CCI T-shirt, contributing to college branding and student engagement.",
    ],
  },
  {
    id: "unc-student-associate",
    company: "University of North Carolina at Charlotte",
    title: "Student Associate",
    period: "September 2024 – May 2025",
    location: "Charlotte, NC",
    major: false,
    logo: "unc-charlotte.png",
    highlights: [
      "Managed cashiering operations at the university dining facility (SoVi), ensuring accurate transactions, compliance, and positive customer experience in a fast-paced environment.",
      "Strengthened problem-solving, time management, and communication skills while handling high-volume service operations.",
    ],
  },
  {
    id: "internet-removals-automation",
    company: "Internet Removals",
    title: "Support Systems & Automation Engineer",
    period: "February 2023 – June 2024",
    location: "Singapore",
    major: true,
    logo: "internet-removals.png",
    homeSummary:
      "At Internet Removals I engineered Python automation and validation checks that cut repetitive review work by over **60%**, surfaced bottlenecks in large operational datasets, and gave the team clear KPIs and incident‑style views on where takedown workflows were slowing down.",
    highlights: [
      "Developed and maintained Python-based automation and data processing systems to analyze large-scale operational datasets, identify bottlenecks, and surface performance risks.",
      "Designed validation logic and KPI reporting frameworks to support incident-style operational workflows and continuous optimization.",
      "Delivered automation solutions that reduced manual review effort by over 60% and improved platform success rates across multiple external systems.",
      "Collaborated with business and operations teams to translate requirements into reliable, scalable technical implementations.",
    ],
  },
  {
    id: "internet-removals-intern",
    company: "Internet Removals",
    title: "Content Analyst Intern",
    period: "November 2022 – February 2023",
    location: "Brisbane, Queensland, Australia",
    major: false,
    logo: "internet-removals.png",
    highlights: [
      "Supported content analysis and data organization, gaining experience with Microsoft Office, Google Workspace, and Notion.",
      "Contributed to web research and improved customer experience through data insights.",
    ],
  },
  {
    id: "entrant-solutions-founder",
    company: "Entrant Solutions",
    title: "Founder & Head of Support Operations & Automation",
    period: "October 2021 – May 2024",
    location: "India",
    major: true,
    logo: "entrant-solutions.jpg",
    homeSummary:
      "Founded and ran Entrant Solutions, a services business that grew to a distributed team of **500+** professionals, where I designed automation‑first operations, Python/SQL data pipelines, and KPI reporting so client work could scale without adding the same amount of headcount.",
    highlights: [
      "Founded and operated a services-based technology organization supporting a distributed workforce of over 500 professionals.",
      "Led the design and implementation of scalable, automation-first workflows and data-driven operational systems to improve efficiency, reliability, and performance across teams.",
      "Built and maintained Python- and SQL-based data pipelines, validation logic, and reporting systems used to monitor KPIs, SLAs, and operational health.",
      "Translated business and operational requirements into scalable technical solutions; oversaw tooling selection, system design, and performance tracking across multiple functional areas and geographies.",
    ],
  },
  {
    id: "prayaas-data-analyst",
    company: "Prayaas Digitech India Pvt. Ltd.",
    title: "Data Analyst (Operations & Reporting)",
    period: "June 2023 – December 2023",
    location: "Hyderabad",
    major: true,
    logo: "prayaas-digitech.jpg",
    highlights: [
      "Performed exploratory data analysis and built Python- and SQL-based data pipelines for preprocessing, validation, and analytics.",
      "Improved data quality and reduced processing time by approximately 75% across reporting workflows.",
      "Developed dashboards and analytical reports using Power BI, Excel, and Google Sheets to track operational KPIs, support forecasting, and deliver ad-hoc insights for business stakeholders.",
    ],
  },
  {
    id: "bodhi-operations",
    company: "Bodhi",
    title: "Operations Intern",
    period: "April 2022 – August 2023",
    location: "Work From Home",
    major: false,
    logo: "bodhi.png",
    highlights: [
      "Coordinated daily operations between platform users and a distributed network of astrologers; designed and maintained ticket-resolution tracking using Google Sheets and Excel.",
      "Streamlined query handling and escalation processes, contributing to faster issue resolution and stronger customer engagement in a remote, app-based environment.",
    ],
  },
  {
    id: "frnd-campus",
    company: "FRND",
    title: "Campus Ambassador",
    period: "May 2023 – July 2023",
    location: "Bengaluru, Karnataka, India",
    major: false,
    logo: "frnd.png",
    highlights: [
      "Executed promotional campaigns and outreach, increasing brand awareness and engagement; achieved specific targets (subscribers, registrations, reviews).",
      "Developed communication, marketing, and customer service skills through direct audience engagement.",
    ],
  },
  {
    id: "abhyuday-ambassador-1",
    company: "Abhyuday | The Social Body of IIT Bombay",
    title: "Campus Ambassador",
    period: "November 2022 – May 2023",
    location: "Mumbai, Maharashtra, India",
    major: false,
    logo: "abhyuday.jpg",
    highlights: [
      "Contributed to outreach and promotional efforts for Abhyuday, IIT Bombay's social body.",
      "Developed communication and marketing skills through engaging with target audiences.",
    ],
  },
  {
    id: "mechanica-ambassador",
    company: "Mechanica IIT Madras",
    title: "Campus Ambassador",
    period: "March 2023 – April 2023",
    location: "Chennai, Tamil Nadu, India",
    major: false,
    logo: "mechanica.png",
    highlights: [
      "Supported brand visibility and engagement initiatives for Mechanica, IIT Madras.",
      "Aided in promoting events and activities as a campus representative.",
    ],
  },
  {
    id: "aakaar-ambassador",
    company: "Aakaar, IIT Bombay",
    title: "Campus Ambassador",
    period: "December 2022 – February 2023",
    location: "Mumbai, Maharashtra, India",
    major: false,
    logo: "aakar.jpg",
    highlights: [
      "Executed social media and marketing campaigns to promote Aakaar, IIT Bombay.",
      "Contributed to brand awareness and audience engagement efforts.",
    ],
  },
  {
    id: "the-last-mile",
    company: "The Last Mile",
    title: "Team Leader",
    period: "April 2021 – September 2021",
    location: "India",
    major: false,
    logo: "the-last-mile.png",
    highlights: [
      "Led a team on an Amazon telecalling project, engaging with over 200 diverse individuals.",
      "Showcased strong team management, problem-solving, and leadership skills in a BPO environment.",
    ],
  },
  {
    id: "collegedunia-associate-1",
    company: "Collegedunia",
    title: "Campus Associate",
    period: "July 2021 – August 2021",
    location: "India",
    major: false,
    logo: "collegedunia.png",
    highlights: [
      "Contributed to strategic initiatives as a campus associate.",
      "Applied leadership skills in assigned tasks within the internship program.",
    ],
  },
  {
    id: "gigindia-data-1",
    company: "GigIndia",
    title: "Data Entry Operator",
    period: "March 2021 – August 2021",
    location: "India",
    major: false,
    logo: "gigindia.png",
    highlights: [
      "Performed high-volume data entry accurately, ensuring data quality and efficiency.",
      "Gained proficiency in Microsoft Office and improved typing speed.",
    ],
  },
  {
    id: "shine-hr",
    company: "Shine Projects",
    title: "Human Resources Intern",
    period: "May 2021 – June 2021",
    location: "India",
    major: false,
    logo: "shine-projects.png",
    highlights: [
      "Supported HR functions, focusing on improving customer service and employee relations.",
      "Applied leadership skills in managing HR tasks and contributing to team goals.",
    ],
  },
  {
    id: "abhyuday-ambassador-2",
    company: "Abhyuday | The Social Body of IIT Bombay",
    title: "Campus Ambassador",
    period: "August 2020 – April 2021",
    location: "India",
    major: false,
    logo: "abhyuday.jpg",
    highlights: [
      "Contributed to social initiatives and outreach as a Campus Ambassador for IIT Bombay's social body.",
      "Engaged with the student community to promote and support various programs and events.",
    ],
  },
  {
    id: "reach-student",
    company: "REACH Technologies",
    title: "Reach Student Partner",
    period: "February 2021 – March 2021",
    location: "India",
    major: false,
    logo: "reach-technologies.jpg",
    highlights: [
      "Collaborated as a student partner to promote REACH Technologies' initiatives and engage the student community.",
    ],
  },
  {
    id: "sumfeed",
    company: "Sumfeed",
    title: "Book Reviewer",
    period: "January 2021 – March 2021",
    location: "India",
    major: false,
    logo: "sumfeed.jpg",
    highlights: [
      "Conducted thorough book reviews, providing insightful analysis and concise summaries.",
    ],
  },
  {
    id: "neuronerdz-campus-ambassador",
    company: "NEURONERDZ",
    title: "Campus Ambassador",
    period: "January 2021 – February 2021",
    location: "India",
    major: false,
    logo: "neuronerdz.jpg",
    highlights: [
      "Engaged students on campus to promote NEURONERDZ initiatives and events.",
      "Strengthened customer service and communication skills while representing the brand.",
    ],
  },
  {
    id: "ifortis-hr-intern",
    company: "IFortis Corporate",
    title: "Human Resources Intern",
    period: "January 2021 – February 2021",
    location: "India",
    major: false,
    logo: "ifortis-corporate.jpg",
    highlights: [
      "Supported recruitment and HR coordination tasks for a short-term internship program.",
      "Contributed to candidate outreach and initial screening, building leadership and stakeholder communication skills.",
    ],
  },
  {
    id: "collegedunia-associate-2",
    company: "Collegedunia",
    title: "Campus Associate",
    period: "July 2020 – February 2021",
    location: "India",
    major: false,
    logo: "collegedunia.png",
    highlights: [
      "Managed various college-related tasks within a 6-month program to promote Collegedunia.",
      "Developed customer service and leadership skills through campus outreach; earned Master Level Certificate after crossing 1500 points.",
    ],
  },
  {
    id: "global-youngster-campus-rep",
    company: "Global Youngster",
    title: "Campus Representative",
    period: "July 2020 – August 2020",
    location: "India",
    major: false,
    logo: "global-youngster.jpg",
    highlights: [
      "Represented Global Youngster on campus, engaging with the student community.",
      "Supported brand promotion and outreach activities as a campus representative.",
    ],
  },
  {
    id: "codeasylums",
    company: "CodeAsylums Network",
    title: "Campus Ambassador",
    period: "July 2020 – September 2020",
    location: "India",
    major: false,
    logo: "codeasylums-network.jpg",
    highlights: [],
  },
  {
    id: "connectfor",
    company: "ConnectFor",
    title: "Volunteer",
    period: "August 2020",
    location: "India",
    major: false,
    logo: "connectfor.jpg",
    highlights: [
      "Participated in an online event focused on community engagement and social initiatives.",
      "Contributed to a non-profit effort, supporting their mission through virtual involvement.",
    ],
  },
  {
    id: "flipthedeals",
    company: "FlipTheDeals",
    title: "Data Entry Intern",
    period: "August 2020",
    location: "India",
    major: false,
    logo: "flipthedeals.jpg",
    highlights: [
      "Performed data feeding, Excel work, and data verification tasks during a 7-day internship.",
    ],
  },
  {
    id: "gigindia-data-2",
    company: "GigIndia",
    title: "Data Entry Operator",
    period: "May 2020 – July 2020",
    location: "India",
    major: false,
    logo: "gigindia.jpg",
    highlights: [
      "Executed data entry tasks accurately and efficiently as a freelance operator.",
    ],
  },
  {
    id: "ludifu",
    company: "LUDIFU (Let Us Do It For U)",
    title: "Human Resources Manager / Social Media Marketing Intern",
    period: "April 2020 – May 2020",
    location: "India",
    major: false,
    logo: "ludifu.jpg",
    highlights: [
      "Contributed to social media marketing efforts, developing content and strategies to improve online presence.",
    ],
  },
  {
    id: "unschool-influencer",
    company: "Unschool",
    title: "Influencer",
    period: "January 2020 – February 2020",
    location: "Greater Chennai Area, India",
    major: false,
    logo: "unschool.jpg",
    highlights: [
      "Used personal network and communication skills to promote Unschool's learning offerings.",
      "Helped drive sign-ups and awareness through peer recommendations and social media outreach.",
    ],
  },
  {
    id: "neo",
    company: "National Engineering Olympiad",
    title: "National Leader",
    period: "April 2020",
    location: "India",
    major: false,
    logo: "national-engineering-olympiad.jpg",
    highlights: [
      "Held a leadership position within a national engineering Olympiad, contributing to its organization and execution.",
    ],
  },
  {
    id: "eyewearlabs",
    company: "Eyewearlabs",
    title: "Campus Ambassador",
    period: "March 2020 – April 2020",
    location: "India",
    major: false,
    logo: "eyewearlabs.png",
    highlights: [
      "Promoted the Eyewearlabs brand across various digital platforms and networks.",
    ],
  },
  {
    id: "career360",
    company: "Career 360",
    title: "Campus Ambassador",
    period: "February 2020 – March 2020",
    location: "Chennai, Tamil Nadu, India",
    major: false,
    logo: "career-360.jpg",
    highlights: [
      "Achieved weekly targets for collecting genuine college reviews across India.",
      "Contributed to market research by gathering valuable student feedback.",
    ],
  },
  {
    id: "handspeaks",
    company: "Handspeaks",
    title: "Publicity Intern",
    period: "January 2020",
    location: "Chennai Area, India",
    major: false,
    logo: "handspeaks.jpg",
    highlights: [
      "Achieved goal of gaining 50 legitimate subscribers, demonstrating effective outreach.",
    ],
  },
  {
    id: "frapp",
    company: "Frapp (now Futwork)",
    title: "Promoter",
    period: "September 2019",
    location: "Chennai Area, India",
    major: false,
    logo: "frapp.png",
    highlights: [
      "Promoted Frapp, driving registrations and expanding the user base.",
      "Developed foundational skills in promotion, leadership, and customer engagement.",
    ],
  },
];

export function getMajorExperiences(): ExperienceEntry[] {
  const homeIds = new Set<ExperienceEntry["id"]>([
    "unc-cgll-global-niner",        // Global Niner (Process Automation)
    "entrant-solutions-founder",    // Entrant Solutions
    "internet-removals-automation", // Internet Removals
  ]);
  return experiences.filter((e) => homeIds.has(e.id));
}


