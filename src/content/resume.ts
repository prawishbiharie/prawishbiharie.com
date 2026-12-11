export type Experience = {
  role: string,
  company: string,
  note?: string,
  period: string
  highlights?: string[]
}

export const experience: Experience[] = [
  {
    role: "Enterprise Systems Engineer",
    company: "GISsat",
    note: "Esri distributor, Suriname",
    period: "Feb 2026 - present",
    highlights: []
  },
  {
    role: "Junior Solutions Engineer",
    company: "GISsat",
    note: "Esri distributor, Suriname",
    period: "Sept 2024 – Feb 2026",
    highlights: [],
  },
  {
    role: "Web Administrator",
    company: "Lybra Training, Coaching & Consulting",
    period: "Jun 2024 – Sept 2024",
    highlights: [],
  },
  {
    role: "Application Developer",
    company: "Natuurtechnisch Instituut (MBO) - Internship",
    period: "May 2021 – Aug 2021",
    highlights: [],
  },
]

export type Education = {
  degree: string,
  school: string,
  focus: string
}

export const education: Education[] = [
  {
    degree: "Electrical Engineering - High School",
    school: "Natuurtechnisch Instituut (MBO)",
    focus: "Low Voltage, IoT and Embedded Systems",
  }
]

export type Language = {
  title: string,
  proficiency: "Low" | "Mid" | "High",
  isPrimary?: boolean
}

export const language: Language[] = [
  {
    title: "Dutch",
    proficiency: "High",
    isPrimary: true
  },
  {
    title: "English",
    proficiency: "High",
    isPrimary: false
  }
]

