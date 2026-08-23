export const personal = {
  name: "Mohammed Saad Siddiqui",
  firstName: "Saad",
  roles: [
    "QA Automation Engineer",
    "Playwright Specialist",
    "SDET",
    "Test Architecture Enthusiast",
  ],
  location: "Navi Mumbai, Maharashtra, India",
  email: "siddiquisaad973@gmail.com",
  phone: "+91 7715804933",
  github: "https://github.com/saad-ken",
  linkedin: "https://www.linkedin.com/in/saad-mohammed-siddiqui-699b61414/",
  resumeUrl: "Saad-Siddiqui-Resume.pdf",
  photoUrl: "profile.jpg",
  tagline:
    "I build automation frameworks that catch bugs before your users do — turning fragile releases into confident ones.",
  summary:
    "Detail-oriented Software Test Engineer with 3+ years of hands-on experience in manual and UI automation testing using Playwright. I design, develop, and execute comprehensive test plans, engineer scalable automation frameworks, and integrate them deep into CI/CD pipelines — cutting testing time while raising release confidence.",
};

export const stats = [
  { label: "Years of Experience", value: 3, suffix: "+" },
  { label: "Automation Scripts Shipped", value: 500, suffix: "+" },
  { label: "Efficiency Improvement", value: 35, suffix: "%" },
  { label: "Requirement Coverage", value: 100, suffix: "%" },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "QA Analyst",
    company: "ZI Systech Pvt Ltd",
    period: "Sep 2023 — Present",
    points: [
      "Developed, enhanced, and maintained test plans and test cases for manual and automated software testing, ensuring comprehensive coverage and accuracy.",
      "Conducted Black Box, Regression, Smoke, Sanity, Functional, and System testing to guarantee software quality across releases.",
      "Owned QA for integrations spanning Salesforce, HTTP targets, Zapier, SOAP, REST, and service APIs — identifying and reporting P2/P3 defects on a survey platform.",
      "Built and maintained a Playwright automation framework wired into CI/CD pipelines for continuous web application testing and reporting.",
      "Designed 500+ reusable automation scripts using Playwright, JavaScript, Selenium, Java, and TestNG — lifting test execution efficiency by 35%.",
      "Automated API test suites with Rest Assured and Postman across GET, POST, PUT, and DELETE flows.",
      "Engineered scalable frameworks using POM, data-driven, and keyword-driven approaches, and BDD test flows with Cucumber.",
      "Drove end-to-end, performance, SIT, and UAT testing, resolving critical defects pre-release across Android and iOS platforms.",
    ],
  },
  {
    role: "Intern",
    company: "MTIS",
    period: "Jun 2019 — Jul 2019",
    points: [
      "Built mobile apps in Android Studio, learning the fundamentals of native app development.",
    ],
  },
];

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Automation & Testing",
    description: "Frameworks and methodologies I use to catch defects early.",
    skills: [
      "Playwright",
      "Selenium",
      "TestNG",
      "BDD / Cucumber",
      "Manual Testing",
      "Regression Testing",
      "API Testing",
    ],
  },
  {
    title: "Languages",
    description: "Languages I script, automate, and debug in — currently deepening my Python skills.",
    skills: ["JavaScript", "TypeScript", "Java", "Python"],
  },
  {
    title: "Frontend & Web Development",
    description: "Building the products I test, not just the tests around them.",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Tools & DevOps",
    description: "The pipeline that gets tests running on every commit.",
    skills: ["Git", "Jenkins", "Docker", "Azure", "Postman", "Rest Assured"],
  },
  {
    title: "Core Strengths",
    description: "How I approach quality as a discipline.",
    skills: [
      "Test Plan Design",
      "Defect Tracking",
      "SIT / UAT",
      "Problem-Solving",
      "Cross-Platform QA",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Playwright Automation Framework",
    description:
      "A CI/CD-integrated UI automation framework built from the ground up for a production survey platform, cutting manual regression effort and catching defects before release.",
    highlights: [
      "500+ reusable, maintainable test scripts",
      "35% improvement in execution efficiency",
      "Playwright + JavaScript with POM architecture",
    ],
    tags: ["Playwright", "JavaScript", "CI/CD", "POM"],
  },
  {
    title: "API Test Automation Suite",
    description:
      "End-to-end API test coverage across Salesforce, SOAP, REST, and service integrations, verifying contract correctness on every deploy.",
    highlights: [
      "GET / POST / PUT / DELETE flows automated",
      "Rest Assured + Postman collections",
      "P2/P3 defect triage on live integrations",
    ],
    tags: ["Rest Assured", "Postman", "REST", "SOAP"],
  },
  {
    title: "Cross-Browser & BDD Test Framework",
    description:
      "A Selenium + Java + TestNG framework layered with Cucumber BDD, giving non-technical stakeholders readable specs for every test scenario.",
    highlights: [
      "Data-driven & keyword-driven design",
      "Gherkin specs for business-readable tests",
      "Full regression + smoke + sanity coverage",
    ],
    tags: ["Selenium", "Java", "TestNG", "Cucumber"],
  },
  {
    title: "Cross-Platform Mobile QA",
    description:
      "Functional, performance, and UX testing across Android and iOS, ensuring feature parity and reliability across every device tier.",
    highlights: [
      "Android + iOS functional testing",
      "Performance & UX validation",
      "SIT and UAT sign-off before release",
    ],
    tags: ["Android", "iOS", "Performance", "UAT"],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering — Computer Engineering",
    school: "CSMIT",
    detail: "CGPI 8.36",
    year: "2023",
  },
  {
    degree: "Diploma — Computer Engineering",
    school: "Kalsekar Polytechnic",
    detail: "84.11%",
    year: "2020",
  },
  {
    degree: "SSC",
    school: "Anjuman Islam Allana English High School",
    detail: "68.10%",
    year: "2016",
  },
];

export const activities = [
  {
    title: "Responsive Web Design",
    org: "FreeCodeCamp",
  },
  {
    title: "React JS Training",
    org: "Internshala",
  },
];
