import { 
  FaGithub, 
  FaCode, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaCertificate
} from 'react-icons/fa';
import { 
  SiNextdotjs, 
  SiJavascript, 
  SiTailwindcss, 
  SiMysql, 
  SiNodedotjs, 
  SiExpress, 
  SiFramer
} from 'react-icons/si';

export const personalDetails = {
  name: "Vrutik Hirpara",
  role: "Software Developer",
  phone: "+91 7383720075",
  email: "vrutikhirpara01@gmail.com",
  location: "Ahmedabad, Gujarat",
  summary: "Detail-oriented Software Developer with a strong foundation in React.js, Next.js, JavaScript, HTML, CSS, Tailwind CSS, and MySQL. Currently working at Coding Cloud, focused on modern web development and responsive user experiences. Eager to contribute technical expertise in a challenging and innovative environment.",
  linkedin: "https://linkedin.com/in/vrutik-hirpara",
  github: "https://github.com/vrutik-hirpara"
};

export const skills = [
  { name: "React.js", icon: <FaReact className="text-blue-400" />, category: "Frontend" },
  { name: "Next.js", icon: <SiNextdotjs className="text-white" />, category: "Frontend" },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" />, category: "Language" },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, category: "Frontend" },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" />, category: "Frontend" },
  { name: "Framer Motion", icon: <SiFramer className="text-pink-500" />, category: "Animation" },
  { name: "MySQL", icon: <SiMysql className="text-blue-300" />, category: "Database" },
  { name: "Node.js", icon: <SiNodedotjs className="text-green-500" />, category: "Backend" },
  { name: "Express.js", icon: <SiExpress className="text-gray-400" />, category: "Backend" },
  { name: "GitHub", icon: <FaGithub className="text-white" />, category: "Tools" }
];

export const experience = [
  {
    company: "Coding Cloud",
    role: "Frontend Developer",
    duration: "Present",
    description: "Developing modern and responsive web applications using React.js and Next.js. Building reusable UI components with Tailwind CSS. Working with JavaScript for dynamic frontend functionality and asynchronous operations. Converting UI/UX designs into optimized and responsive web pages. Improving website performance and user experience across devices.",
    link: "https://codingcloud.co.in"
  }
];

export const education = [
  {
    institution: "Ganpat University",
    degree: "B.Tech (Information Technology)",
    year: "Aug 2022 – Present",
    icon: <FaGraduationCap />
  },
  {
    institution: "Shri Vashishtha Vidhyalaya, Surat, Gujarat",
    degree: "Higher Secondary Education (HSC)",
    year: "Jun 2021 – Mar 2022",
    icon: <FaBriefcase />
  },
  {
    institution: "Shri Vashishtha Vidhyalaya, Surat, Gujarat",
    degree: "Secondary Education (SSC)",
    year: "Jun 2019 – Mar 2020",
    icon: <FaBriefcase />
  }
];

export const projects = [
  {
    id: 1,
    title: "Coding Cloud",
    platform: "Web",
    description: "Developed modern, responsive, and performance-optimized web interfaces using React.js, Next.js, JavaScript, and Tailwind CSS. Built reusable UI components, integrated REST APIs, implemented JWT-based authentication, and developed secure payment integration features while creating smooth and interactive user experiences with Framer Motion.",
    features: [
      "Built responsive and mobile-friendly UI components",
      "Integrated REST APIs and dynamic data rendering",
      "Implemented secure JWT Authentication",
      "Developed payment gateway integration features",
      "Improved website performance and user experience",
      "Created animations, hover effects, and modern layouts",
      "Worked with scalable component-based architecture",
      "Focused on SEO-friendly and clean frontend development"
    ],
    responsibilities: [
      "Frontend Architecture & Development",
      "API Integration & Authentication",
      "UI/UX Implementation & Animation",
      "Performance Optimization"
    ],
    tech: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion", "REST APIs", "JWT Authentication", "GitHub"],
    category: "Web Development",
    appstore: "#",
    playstore: "#",
    link: "https://codingcloud.co.in",
    image: "/logo.png"
  },
  {
    id: 2,
    title: "Enterprise Role-Based HR & Admin Panel",
    platform: "Web",
    description: "Developed a complete Role-Based HR & Admin Management System for a car PPF company. The platform centralizes employee management, HR operations, attendance tracking, salary payouts, sales activities, travel planning, and expense management within a secure admin dashboard.",
    features: [
      "Department & Role Management",
      "Office Branch Management",
      "Employee & HR Management",
      "Leave & Attendance Management",
      "Salary Payout System",
      "Sales & Lead Tracking",
      "Travel Planning & Expense Management"
    ],
    responsibilities: [
      "Developed complete frontend architecture in React.js",
      "Implemented dynamic role-based routing and protected pages",
      "Built responsive UI for desktop, tablet, and mobile devices",
      "Integrated secure JWT Authentication and REST APIs",
      "Created reusable and scalable component structure",
      "Maintained client confidentiality throughout the project"
    ],
    tech: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "Axios"],
    category: "Enterprise Dashboard",
    appstore: "#",
    playstore: "#"
  }
];
