export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  graduation: string;
}

export interface LeadershipItem {
  role: string;
  institution: string;
  highlights: string[];
}

export const education: EducationItem = {
  degree: "B.Sc. in Computer Science",
  field: "Information & Communication Technology",
  institution: "Hope Enterprise University College",
  location: "Addis Ababa, Ethiopia",
  graduation: "Class of 2026",
};

export const academicLeadership: LeadershipItem = {
  role: "ICT Club Advisor and Parliament ICT Representative",
  institution: "Hope Enterprise University College",
  highlights: [
    "Mentored 80+ students in programming, web engineering, and practical project development.",
    "Organized university hackathons to foster collaborative problem-solving and software prototyping.",
    "Organized hands-on technical workshops covering modern software tools and engineering fundamentals.",
    "Supported student technology initiatives and institutional ICT representation.",
  ],
};
