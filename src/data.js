// ============================================================
//  EDIT ONLY THIS FILE to change your portfolio content.
//  Search for "TODO" to find every placeholder.
// ============================================================

export const me = {
  name: "Krushna",                         // TODO: full name
  role: "Full-Stack Java Developer",
  headline: "I build Spring Boot and React systems, and deploy them on AWS.",
  intro:
    "Final-year Computer Engineering student. I learn by building real systems and debugging them: REST APIs, JPA relationships, payments, cloud deployment.",
  status: "Open to internships and full-time roles", // TODO: add graduation year
  location: "India",                       // TODO: city
  email: "you@example.com",                // TODO
  github: "https://github.com/your-username",     // TODO
  linkedin: "https://linkedin.com/in/your-username", // TODO
  resume: "/resume.pdf",                   // TODO: put your PDF at public/resume.pdf
  about: [
    "I am a final-year Computer Engineering student focused on backend development with Java and Spring Boot, and full-stack work with React.",
    "My strongest learning comes from shipping: I built a hotel booking platform end to end, integrated payments, stored media on S3, and I am now learning AWS by deploying real projects instead of memorising services.",
  ],
  facts: [
    ["Focus", "Java backend, full-stack, AWS and DevOps"],
    ["Looking for", "Internships and junior developer roles"],
    ["Based in", "India (open to relocate)"],           // TODO
    ["Languages", "English, Hindi, Marathi"],            // TODO
  ],
};

// Hero diagram: the request path of your main project. Click a node.
export const flow = [
  { id: "client", label: "React", x: 10, y: 120, title: "React + Vite SPA", text: "Component UI, hooks, Tailwind styling, API calls with FormData and JSON." },
  { id: "proxy", label: "Nginx", x: 150, y: 120, title: "Nginx on EC2", text: "Reverse proxy in front of the API. Part of my single-instance AWS deployment." },
  { id: "api", label: "Spring Boot", x: 290, y: 120, w: 120, title: "Spring Boot API", text: "REST controllers, service layer, JPA/Hibernate. JWT with Spring Security is being added." },
  { id: "db", label: "MySQL", x: 450, y: 40, title: "MySQL", text: "Relational schema with JPA entity relationships for users, hotels, rooms and bookings." },
  { id: "store", label: "AWS S3", x: 450, y: 200, title: "AWS S3", text: "Room images are uploaded through the backend and stored in an S3 bucket." },
];

export const skills = [
  { group: "Backend", items: [["Java", "Daily"], ["Spring Boot", "Daily"], ["Spring Data JPA / Hibernate", "Daily"], ["REST APIs", "Daily"], ["Spring Security + JWT", "Learning"]] },
  { group: "Frontend", items: [["React", "Daily"], ["JavaScript (ES6+)", "Daily"], ["Tailwind CSS", "Comfortable"], ["HTML / CSS", "Comfortable"], ["Vite", "Comfortable"]] },
  { group: "Cloud and DevOps", items: [["AWS EC2", "Learning"], ["AWS S3", "Comfortable"], ["Linux and SSH", "Learning"], ["Nginx", "Learning"], ["Git and GitHub", "Daily"], ["Docker", "Learning"]] },
  { group: "Data", items: [["MySQL", "Comfortable"], ["SQL", "Comfortable"], ["Data structures and algorithms", "Comfortable"]] },
  // TODO: adjust levels honestly. Recruiters will probe anything marked "Daily".
];

export const projects = [
  {
    title: "Quickstay: hotel booking platform",
    category: "Full-stack",
    status: "In progress",
    summary: "Full-stack booking system where guests browse hotels, book rooms and pay online.",
    highlights: [
      "React + Vite frontend with Tailwind, backed by a Spring Boot + JPA + MySQL API.",
      "Room images uploaded to AWS S3 through the backend.",
      "Razorpay payments: backend order creation and signature verification.",
      "Secrets in environment variables, two repos with feature-branch workflow.",
      "Next: own JWT + Spring Security auth, with checks so users can only pay for their own booking.",
    ],
    stack: ["React", "Spring Boot", "MySQL", "JPA", "AWS S3", "Razorpay", "Tailwind"],
    github: "", // TODO: repo link
    demo: "",   // TODO: live link (deploy it, this matters)
  },
  {
    title: "A11yBrowse: accessibility-driven browser automation",
    category: "Backend / AI",
    status: "Built",
    summary: "Middleware that uses the browser accessibility tree (AXTree, WCAG semantics) to give LLMs a structured view of a page for browser automation.",
    highlights: [
      "Uses accessibility infrastructure instead of brittle CSS selectors or screenshots.",
      "Presented to a panel with a prepared walkthrough and Q&A.",
    ],
    stack: ["Accessibility tree", "WCAG", "LLM", "Browser automation"], // TODO: add language/frameworks
    github: "",
    demo: "",
  },
  {
    title: "Three-tier deployment on AWS EC2",
    category: "Cloud and DevOps",
    status: "In progress",
    summary: "Frontend, Spring Boot API and MySQL running on one EC2 instance, to understand each moving part before using managed services.",
    highlights: [
      "Linux server setup over SSH, Java runtime, MySQL install.",
      "Spring Boot running as a systemd service with environment variables.",
      "Security groups and ports configured; Nginx as reverse proxy.",
    ],
    stack: ["EC2", "Linux", "Nginx", "systemd", "Spring Boot", "MySQL"],
    github: "",
    demo: "",
  },
  // TODO: copy a block above to add more projects.
];

export const learning = {
  now: "AWS, by building: single-EC2 deployment first, then managed services.",
  next: ["RDS and S3 with IAM roles", "Docker", "CI/CD with GitHub Actions"], // TODO: edit to your real plan
};

export const journey = {
  experience: [
    // TODO: add internships, freelance, open source. Delete this block if none yet.
    { when: "Month Year to Month Year", title: "Role title", org: "Company", points: ["What you built, with a number if you have one.", "Tech used and what you owned."] },
  ],
  education: [
    { when: "2022 to 2026", title: "B.E. / B.Tech in Computer Engineering", org: "Your University", points: ["CGPA: X.X  (TODO)", "Relevant: DBMS, OS, Computer Networks, DSA, OOP"] }, // TODO
  ],
};

export const certs = [
  // TODO: replace with real ones, or delete the section entry in App.jsx
  { name: "AWS Cloud Practitioner (target)", by: "Amazon Web Services", link: "" },
];

export const achievements = [
  // TODO: hackathons, coding profiles, rankings, talks
  "Presented A11yBrowse to a technical panel",
];
