export const site = {
  name: "Ronymar A. Tejano",
  location: "Butuan City, Philippines",
  tagline: "Software Engineer | Web Developer | UX/UI Designer",
  /** Optional: URL to profile image (e.g. /avatar.jpg). Leave empty for initials placeholder. */
  avatarUrl: "" as string | undefined,
  /** Show verified checkmark next to name */
  verified: true,
  /** Optional: Facebook profile URL – verified badge links here when set */
  facebookUrl: "" as string | undefined,
  email: "tejanoronymar@gmail.com",
  calendlyUrl: "https://calendly.com/tejanoronymar",
  blogUrl: "https://blog.yoursite.com",
  linkedin: "https://linkedin.com/in/ronymar-tejano",
  github: "https://github.com/ronymarjr",
  instagram: "https://instagram.com/ronymarjr",
};

export const heroBadges: { label: string; href: string; subtitle?: string }[] =
  [];

export const about = `I am a full-stack software engineer with hands-on experience in end-to-end product development, from requirements gathering and system planning to implementation, optimization, and long-term maintenance. I am currently part of ISySS-CDM, a three-year project where I work as a senior programmer and take on key responsibilities in data gathering, software development, architecture design, and making sure the codebase remains efficient, scalable, and maintainable as the project grows.

Beyond full-stack engineering, I also have a strong interest in immersive technologies and have previously contributed to a DOST-funded initiative, MARVELTechnologies, which focused on building AR/VR solutions through mining simulation use cases. That experience expanded my perspective on simulation-driven learning and interactive environments, and it strengthened my ability to design solutions across both traditional and emerging platforms.

I also work on mobile development using React Native and Flutter, and I continue to broaden my technical focus through DevOps automation, workflow improvement, and AI-powered solutions that help teams deliver faster, smarter, and with greater consistency.`;

export const experience = [
  {
    role: "Machine Learning-Driven Fish Identification for Dietary Recommendation",
    company: "Undergraduate Thesis",
    year: "",
  },
  { role: "Farm2Home Project", company: "Start Up", year: "" },
  {
    role: "Vice President",
    company: "CSU Taekwondo Club",
    year: "2025 – 2026",
  },
  {
    role: "Public Relations Officer",
    company: "CSU Taekwondo Club",
    year: "2024 – 2025",
  },
  {
    role: "Business Manager",
    company: "CSU Taekwondo Club",
    year: "2023 – 2024",
  },
  {
    role: "Pencak Silat (Tanding) - Quarter Finalist",
    company: "MASTS",
    year: "2025",
  },
  {
    role: "Pencak Silat (Tanding) - Quarter Finalists",
    company: "National SCUAA",
    year: "2025",
  },
  {
    role: "Pencak Silat (Tanding) - Silver Medalist",
    company: "MASTS",
    year: "2024",
  },
];

export const techStack = {
  frontend: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  backend: ["Node.js", "Python", "PostgreSQL", "MongoDB"],
  devops: ["AWS", "Docker", "Kubernetes", "GitHub Actions"],
  modeling: [
    "3D Modeling",
    "Blender",
    "Animation",
    "Texture Editing",
    "Unity Game Engine",
    "C#",
  ],
};

export const projects = [
  {
    name: "personal-portfolio",
    description: "ITE 18 midterm exam",
    url: "https://github.com/ronymartejano/personal-portfolio",
    domain: "github.com/ronymartejano/personal-portfolio",
  },
  {
    name: "vcard-personal-portfolio",
    description:
      "A personal portfolio website built with Next.js, Tailwind CSS, and TypeScript, showcasing my experience, projects, and skills in a clean and modern design.",
    url: "https://github.com/ronymartejano/vcard-personal-portfolio",
    domain: "github.com/ronymartejano/vcard-personal-portfolio",
  },
  {
    name: "Cookify",
    description: "AI-powered recipe recommendation app",
    url: "https://github.com/ronymartejano/Cookify",
    domain: "github.com/ronymartejano/Cookify",
  },
  {
    name: "sungold",
    description: "A mobile app for tracking and managing personal fitness goals",
    url: "https://github.com/ronymartejano/sungold",
    domain: "github.com/ronymartejano/sungold",
  },
  {
    name: "Tejano_Resume",
    description: "A resume website built with React and Tailwind CSS, showcasing my professional experience, skills, and projects in a visually appealing and easy-to-navigate format.",
    url: "https://github.com/ronymartejano/Tejano_Resume",
    domain: "github.com/ronymartejano/Tejano_Resume",
  },
];

export const certifications: {
  name: string;
  issuer: string;
  href: string;
  year?: string;
  image?: string;
}[] = [
  {
    name: "2025 National SCUAA Games",
    issuer: "Philippine Association of State Universities and Colleges",
    href: "#",
    image: "/certifications/SCUAA.jpg",
  },
  {
    name: "Certification Of Achievement",
    issuer: "BITS & BYTES",
    href: "#",
    image: "/certifications/Appreciation.jpg",
  },
  {
    name: "Pencak Silat",
    issuer: "MASTS",
    href: "#",
    image: "/certifications/MASTS.jpg",
  },
  {
    name: "HUDYAKA",
    issuer: "League Of Campus Organizations",
    href: "#",
    image: "/certifications/LGO.jpg",
  },
  {
    name: "Certification Of Participation",
    issuer: "CCIS LSG",
    href: "#",
    image: "/certifications/CCISLSG.jpg",
  },
  {
    name: "FARM2HOME",
    issuer: "Office of the Technology Business Incubator",
    href: "#",
    image: "/certifications/FARM2HOME.jpg",
  },
  {
    name: "Certificate Of Participation",
    issuer: "Startup Innovation Congress 2026",
    href: "#",
    image: "/certifications/FSUU.jpg",
  },
];

export const gallery: { src: string; alt: string }[] = [
  { src: "/gallery/image1.jpeg", alt: "Gallery image 1" },
  { src: "/gallery/image2.jpeg", alt: "Gallery image 2" },
  { src: "/gallery/image3.jpeg", alt: "Gallery image 3" },
  { src: "/gallery/image4.jpeg", alt: "Gallery image 4" },
  { src: "/gallery/image5.jpeg", alt: "Gallery image 5" },
  { src: "/gallery/image6.jpeg", alt: "Gallery image 6" },
  { src: "/gallery/image7.jpeg", alt: "Gallery image 7" },
  { src: "/gallery/image8.jpeg", alt: "Gallery image 8" },
  { src: "/gallery/image9.jpeg", alt: "Gallery image 9" },
  { src: "/gallery/image10.jpeg", alt: "Gallery image 10" },
  { src: "/gallery/image11.jpg", alt: "Gallery image 11" },
  { src: "/gallery/image12.jpg", alt: "Gallery image 12" },
  { src: "/gallery/image13.jpg", alt: "Gallery image 13" },
  { src: "/gallery/image14.JPG", alt: "Gallery image 14" },
  { src: "/gallery/image15.JPG", alt: "Gallery image 15" },
  { src: "/gallery/image16.JPG", alt: "Gallery image 16" },
  { src: "/gallery/image17.JPG", alt: "Gallery image 17" },
];
