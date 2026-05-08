import { 
  FaGithub, 
  FaCode, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaAndroid,
  FaJava,
  FaGitAlt
} from 'react-icons/fa';
import { 
  SiDart, 
  SiSqlite, 
  SiHive, 
  SiPostman, 
  SiFramer, 
  SiJavascript,
  SiFirebase, 
  SiFlutter,
  SiAppstore,
  SiGoogleplay
} from 'react-icons/si';

export const personalDetails = {
  name: "Nikki Sahu",
  role: "Software Developer",
  phone: "9664753223",
  email: "sahunikki84808@gmail.com",
  location: "Ahmedabad, Gujarat",
  summary: "Experienced Android and Flutter developer with 3+ years of expertise in building robust, high-performance mobile applications. Passionate about creating seamless user experiences and efficient backend integrations.",
  linkedin: "https://www.linkedin.com/in/nikki-sahu-a6038b183?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github: "https://github.com/Nikkisahu"
};

export const skills = [
  { name: "Flutter", icon: <SiFlutter className="text-blue-400" />, category: "Mobile" },
  { name: "Dart", icon: <SiDart className="text-blue-500" />, category: "Mobile" },
  { name: "Android Development", icon: <FaAndroid className="text-green-500" />, category: "Mobile" },
  { name: "Core Java", icon: <FaJava className="text-red-500" />, category: "Mobile" },
  { name: "Firebase", icon: <SiFirebase className="text-yellow-500" />, category: "Backend" },
  { name: "REST APIs", icon: <SiPostman className="text-orange-500" />, category: "Backend" },
  { name: "SQLite / Hive", icon: <SiSqlite className="text-blue-300" />, category: "Database" },
  { name: "State Management", icon: <SiFramer className="text-pink-500" />, category: "Architecture" },
  { name: "Payment Gateways", icon: <SiJavascript className="text-yellow-400" />, category: "Integration" },
  { name: "Git / GitHub", icon: <FaGithub className="text-white" />, category: "Tools" },
  { name: "MVVM Architecture", icon: <FaBriefcase className="text-purple-400" />, category: "Architecture" },
];

export const experience = [
  {
    company: "Innovura Technologies Private Limited",
    role: "Flutter Developer",
    duration: "May 2025 – Present",
    description: "Leading mobile app development using Flutter and Dart. Implementing complex features like real-time notifications and payment integrations."
  },
  {
    company: "Maxgen Technologies Private Limited",
    role: "Flutter Developer",
    duration: "Jan 2023 – April 2025",
    description: "Developed and maintained multiple mobile applications. Focused on UI consistency, state management, and API integrations."
  }
];

export const education = [
  {
    institution: "Swami Narayan University",
    degree: "Degree in Information Technology",
    year: "Expected Completion: 2026",
    icon: <FaGraduationCap />
  },
  {
    institution: "Swami Narayan College Of Engineering",
    degree: "Diploma in Information Technology",
    year: "2022",
    icon: <FaBriefcase />
  }
];

export const projects = [
  {
    id: 1,
    title: "TradeBridge",
    platform: "Android & iOS",
    description: "Agri-commodity e-commerce B2B platform for small & medium businesses in India.",
    features: ["Coupons", "Wallet System", "Firebase Cloud Messaging (FCM)", "Referral Code System"],
    responsibilities: ["Developed core app features", "Implemented push notifications", "Worked on coupons and referral systems"],
    tech: ["Flutter", "Dart", "Firebase FCM", "REST APIs"],
    category: "E-commerce",
    appstore: "https://apps.apple.com/in/app/tradebridge/id1522137937",
    playstore: "https://play.google.com/store/apps/details?id=com.ashapura.tradebridge&pcampaignid=web_share"
  },
  {
    id: 2,
    title: "ConnectWell-CIS",
    platform: "iOS",
    description: "Continuous Improvement System designed to streamline operations and improve organizational productivity.",
    features: ["Issue Ticketing System", "Corrective Action Report (CAR)", "Kaizen Management", "To-Do Module", "Project Management", "Call Logs"],
    responsibilities: ["Developed multiple workflow modules", "Implemented notification systems", "Improved operational management features"],
    tech: ["Flutter", "Firebase", "Project Management"],
    category: "Enterprise",
    appstore: "#"
  },
  {
    id: 3,
    title: "LP Superstar",
    platform: "Android & iOS",
    description: "Platform related to manufacturing and inventory/sales management.",
    features: ["Order & Inventory Tracking", "Real-time stock monitoring", "Encrypted Transactions", "Firebase Notifications"],
    responsibilities: ["Developed mentoring chat system", "App-to-App Calling", "Real-time notifications"],
    tech: ["Flutter", "Inventory Management", "Real-time Monitoring"],
    category: "Utility",
    appstore: "https://apps.apple.com/in/app/lp-superstar/id6752997406",
    playstore: "https://play.google.com/store/apps/details?id=com.innovura.lp_screw&pcampaignid=web_share"
  },
  {
    id: 4,
    title: "TradeZapp",
    platform: "Android & iOS",
    year: "2025-2026",
    role: "Flutter Developer",
    description: "B2B/B2C mobile commerce platform with separate buyer and seller experiences.",
    features: ["Product Discovery", "Bidding System", "Cart & Checkout", "Order Management", "Wallet/Credit System", "Subscription Support", "Online Payments"],
    responsibilities: ["Built buyer/seller journeys", "Integrated multiple payment gateways (Razorpay, PayU, HDFC)", "Implemented dynamic payment configurations", "Resolved Android dependency/build issues"],
    tech: ["Flutter", "Dart", "Firebase", "REST APIs", "Razorpay", "PayU", "HDFC Payment"],
    category: "E-commerce",
    appstore: "https://apps.apple.com/in/app/tradezapp-aapka-digital-store/id6742277787",
    playstore: "https://play.google.com/store/apps/details?id=com.tradezapp.app&pcampaignid=web_share"
  },
  {
    id: 5,
    title: "CallOS",
    platform: "Android",
    year: "2025-2026",
    description: "Business call management and audit-friendly call tracking application designed for teams.",
    features: ["Smart Call Log Tracking", "Dual-SIM Support", "Call Recording Folder Selection", "Audit Logs with Export", "Battery Optimization Guidance", "Secure Account Access"],
    responsibilities: ["Designed for phone-based communication teams", "Implemented secure logs and export functionality"],
    tech: ["Flutter", "Android SDK", "Local Storage", "Audit Logs"],
    category: "Communication",
    playstore: "#"
  },
  {
    id: 6,
    title: "Menta",
    platform: "Android & iOS",
    year: "2023-2024",
    description: "Career mentoring platform for students and job seekers with real-time features.",
    features: ["Instant Mentoring", "Skill Development Resources", "Job Preparation Tools", "App-to-App Calling using ZEGOCLOUD", "Real-time Chat using Firebase"],
    responsibilities: ["Built mentoring chat system", "Implemented app calling", "Added real-time notifications"],
    tech: ["Flutter", "ZEGOCLOUD", "Firebase Chat", "FCM"],
    category: "Education",
    appstore: "https://apps.apple.com/in/app/menta-career-job-mentoring/id6737476074",
    playstore: "https://play.google.com/store/apps/details?id=com.menta.application&pcampaignid=web_share"
  },
  {
    id: 7,
    title: "Pustakam",
    platform: "Android & iOS",
    year: "2024-2025",
    description: "E-book application with purchasing and subscription functionality.",
    features: ["Book Purchase", "Subscription Access", "Custom ePub Viewer", "Offline Reading Support", "Firebase Notifications"],
    responsibilities: ["Developed core app features", "Worked on chat/calling/notification systems"],
    tech: ["Flutter", "SQLite", "ePub Viewer", "Firebase"],
    category: "Content",
    appstore: "https://apps.apple.com/in/app/pustakam/id6763243733",
    playstore: "https://play.google.com/store/apps/details?id=com.app.pustakam&pcampaignid=web_share"
  },
  {
    id: 8,
    title: "Medibleep",
    platform: "iOS",
    description: "Healthcare communication platform for medical professionals.",
    features: ["Secure Messaging", "Healthcare Integration", "Real-time Updates"],
    responsibilities: ["Lead iOS Development", "Implemented security protocols"],
    tech: ["Flutter", "iOS SDK", "Security"],
    category: "Healthcare",
    appstore: "https://apps.apple.com/in/app/medibleep/id6746753462"
  }
];
