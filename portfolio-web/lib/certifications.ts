export type Certification = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  /** Icon path under public (e.g. /certifications/datacamp.png) */
  icon: string;
  /** Public URL to the credential (to be filled in later) */
  url?: string;
};

export const certifications: Certification[] = [
  {
    id: "snowflake-genai-datacamp",
    title: "Introduction to Generative AI in Snowflake",
    issuer: "DataCamp",
    issued: "Issued Oct 2025",
    credentialId: "#44,017,682",
    icon: "/certifications/datacamp.jpg",
    url: "https://drive.google.com/file/d/15Vuool01lpLs3Hfo0qKPML8sC5pS4ExB/view?usp=drive_link",
  },
  {
    id: "huggingface-datacamp",
    title: "Working with Hugging Face",
    issuer: "DataCamp",
    issued: "Issued Oct 2025",
    credentialId: "#43,864,360",
    icon: "/certifications/datacamp.jpg",
    url: "https://drive.google.com/file/d/1SY40BwNrkKgAQQsbDyw0jUqztrD_Amvo/view?usp=drive_link",
  },
  {
    id: "pyspark-datacamp",
    title: "Machine Learning with PySpark",
    issuer: "DataCamp",
    issued: "Issued Sep 2025",
    credentialId: "#43,312,285",
    icon: "/certifications/datacamp.jpg",
    url: "https://drive.google.com/file/d/1Y7ZAO7rYZsq-XM2tXSQKNms4cS8ZnSK-/view?usp=drive_link",
  },
  {
    id: "public-speaking-simpliv",
    title: "Public Speaking",
    issuer: "Simpliv LLC",
    issued: "Issued Oct 2020",
    icon: "/certifications/simpliv.jpg",
    url: "https://drive.google.com/file/d/1oVy0yDrl52Gk39s0kaxLdg8rnXu32lfH/view?usp=drive_link",
  },
  {
    id: "business-analytics-pacific",
    title: "Business Analytics",
    issuer: "Pacific University Udaipur",
    issued: "Issued Sep 2022",
    icon: "/certifications/pacific-university-udaipur.png",
    url: "https://drive.google.com/file/d/1HyTYi7MJalCGIS_xvkvkZg7F7A9R2LtS/view?usp=drive_link",
  },
  {
    id: "life-skills-job-market",
    title: "Life Skills to Excel in Job Market",
    issuer: "K. Ramakrishnan College of Technology",
    issued: "Issued May 2020",
    credentialId: "Webinar Certificate",
    icon: "/certifications/excel.jpg",
    url: "https://drive.google.com/file/d/10RGvjwZi22COcc_1bZwGIKRkfjLJLRAn/view?usp=drive_link",
  },
];

