export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  location?: string;
  /** Path to school logo under /education/ (e.g. "unc-charlotte.png"). Add your image to public/education/. */
  logo?: string;
};

export const education: EducationEntry[] = [
  {
    institution: "University of North Carolina at Charlotte",
    degree: "Master of Science (MS), Computer Science — Data Science",
    period: "August 2024",
    location: "Charlotte, NC",
    logo: "unc-charlotte.png",
  },
  {
    institution: "Pacific University",
    degree: "Bachelor of Technology (BTech), Computer Science",
    period: "September 2021 – May 2024",
    location: "Udaipur, India",
    logo: "pacific-university-udaipur.png",
  },
  {
    institution: "Bharath Institute of Science and Technology",
    degree: "Bachelor of Technology (BTech), Aerospace Engineering",
    period: "July 2019 – June 2021",
    location: "Chennai, India",
    logo: "bharath-institute.png",
  },
];
