import { AlertTriangle, Layers } from "lucide-react";

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  category: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  challenge: string;
  solution: string;
  results: {
    value: string;
    label: string;
  }[];
  year: string;
  painPoints: string[];
  architectureFeatures: {
    title: string;
    description: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    authorTitle: string;
  };
  featured?: boolean; // Added featured property
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Transport Management & Revenue Collection System",
    slug: "transport-management-system",
    description:
      "A comprehensive digital infrastructure for nationwide transportation management. Processing secure levy collections with real-time vehicle tracking, advanced encryption, and 95% collection efficiency across major cities.",
    longDescription:
      "Transpay is a revolutionary transportation management platform designed to ensure the safe and easy collection of levies using secure, user-friendly systems. The platform serves as a digital backbone for transportation authorities, enabling them to transform traditional, manual processes into a streamlined, transparent, and highly efficient digital ecosystem.\n\nKey features include real-time vehicle location tracking via proprietary Smart Fairflex devices, secure financial transactions with military-grade encryption, and role-specific dashboards that provide complete visibility to all stakeholders. The system has successfully registered over 500,000 vehicles and achieved a 95% collection efficiency rate.",
    image: "/transport-revenue-collection-system.png",
    gallery: [],
    category: "GovTech & Transit",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Advanced Encryption",
      "Real-time Analytics",
      "IoT Integration",
      "Redis",
      "Interswitch"
    ],
    liveUrl: "https://www.transpaytms.com/",
    githubUrl: "https://github.com/iscedcs/transpay-edo.git", // Placeholder for now
    challenge:
      "The existing infrastructure was literally buckling under the weight of new user registrations. We weren\\'t just fixing bugs; we were fighting a battle against technical debt that threatened the entire regional expansion strategy.",
    solution:
      "The deployment was a success. We reduced operational costs by 40% through infrastructure optimization and removed the transaction ceiling that was previously capping business growth.",
    results: [
      { value: "95%", label: "COLLECTION EFFICIENCY" },
      { value: "500K+", label: "VEHICLES REGISTERED" },
      { value: "Real-time", label: "VISIBILITY" },
    ],
    year: "2024",
    painPoints: [
      "Revenue leakage: Traditional manual levy collection systems were prone to significant revenue loss and lack of accountability.",
      "Operational opacity: Lack of real-time data on vehicle locations and collector activities made it impossible for authorities to monitor operations effectively.",
      "Security risks: Handling large volumes of cash and sensitive data without robust encryption protocols created vulnerabilities for both collectors and the government.",
    ],
    architectureFeatures: [
      {
        title: "IoT Integration (Smart Fairflex)",
        description:
          "Proprietary hardware integration for real-time vehicle tracking and security.",
      },
      {
        title: "Military-Grade Encryption",
        description:
          "Implementation of advanced encryption protocols to ensure all financial and personal data remains confidential.",
      },
      {
        title: "Real-time Analytics Engine",
        description:
          "A robust data processing layer that transforms raw collection data into actionable insights via stakeholder dashboards.",
      },
    ],
    testimonial: {
      quote:
        "The transition was seamless. We saw immediate improvements in system stability, and for the first time, our tech isn\\'t the bottleneck for our vision.",
      author: "AIRs Chairman",
      authorTitle: "Transpay Anambra",
    },
    featured: true,
  },
  {
    id: 2,
    title: "Ariari E-commerce Platform",
    slug: "ariari-e-commerce",
    description:
      "A vibrant online marketplace connecting buyers and sellers across various categories, offering a seamless shopping experience with secure transactions and diverse product listings.",
    longDescription:
      "Ariari is a dynamic e-commerce platform designed to facilitate easy buying and selling of a wide range of products, from fashion to gadgets and home furnishings. The platform emphasizes user-friendliness, secure payment gateways, and efficient product discovery. It aims to empower local businesses and provide consumers with a diverse selection of goods.",
    image: "/ariari-e-commerce.png", // Placeholder image
    gallery: [],
    category: "E-Commerce",
    tags: [
      "Next.js",
      "TypeScript",
      "Stripe",
      "PostgreSQL",
      "E-commerce",
      "Marketplace",
    ],
    liveUrl: "https://www.ariariang.com/",
    githubUrl: "https://github.com/iscedcs/ariaria.git", // Placeholder for now
    challenge:
      "To build a scalable and secure e-commerce marketplace that can handle a large volume of transactions and diverse product categories while providing an intuitive user experience.",
    solution:
      "Implemented a robust backend with secure payment integrations and a flexible product catalog system. Developed a responsive frontend with advanced search and filtering capabilities to enhance user experience.",
    results: [
      { value: "Diverse", label: "PRODUCT CATEGORIES" },
      { value: "Secure", label: "TRANSACTIONS" },
      { value: "Intuitive", label: "USER EXPERIENCE" },
    ],
    year: "2023",
    painPoints: [
      "Fragmented local markets with limited online presence for small businesses.",
      "Lack of a centralized, trustworthy platform for online shopping in various categories.",
      "Challenges in ensuring secure and reliable transactions for both buyers and sellers.",
    ],
    architectureFeatures: [
      {
        title: "Scalable Microservices",
        description:
          "Designed with a microservices architecture to support independent scaling of different platform functionalities.",
      },
      {
        title: "Secure Payment Gateway Integration",
        description:
          "Integrated with leading payment processors to ensure secure and seamless transactions.",
      },
      {
        title: "Advanced Product Catalog",
        description:
          "Flexible and extensible catalog system to manage a wide array of product types and attributes.",
      },
    ],
    testimonial: {
      quote:
        "Ariari has transformed how I sell my products online. It's easy to use, and I've seen a significant increase in my customer base.",
      author: "Local Business Owner",
      authorTitle: "Ariari Vendor",
    },
    featured: false,
  },
  {
    id: 3,
    title: "Whiten Lighten Dental Practice Management",
    slug: "whiten-lighten-emr",
    description:
      "A bespoke Electronic Medical Records (EMR) system for a celebrity dental practice, streamlining patient management, appointments, and treatment plans.",
    longDescription:
      "Developed a custom EMR system for Whiten Lighten, a high-profile dental practice. The system digitizes patient records, automates appointment scheduling, and manages treatment plans, enhancing operational efficiency and patient experience. It ensures secure handling of sensitive patient data and provides a seamless workflow for dental professionals.",
    image: "/whiten-lighten-emr.png", // Placeholder image
    gallery: [],
    category: "Healthcare",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "EMR",
      "Healthcare IT",
    ],
    liveUrl: "https://emr.whitenlightentac.com/",
    githubUrl: "https://github.com/whitenlighten/whiten-lighten-frontend", // Placeholder for now
    challenge:
      "To replace a manual, paper-based patient record system with a secure, efficient, and user-friendly digital EMR solution tailored for a high-volume dental practice.",
    solution:
      "Implemented a cloud-based EMR system with robust data encryption, intuitive UI for quick patient data access, and integrated scheduling. This resulted in reduced administrative overhead and improved data accuracy.",
    results: [
      { value: "15+", label: "YEARS EXPERIENCE" },
      { value: "500+", label: "HAPPY PATIENTS" },
      { value: "4.9", label: "RATING" },
    ],
    year: "2025",
    painPoints: [
      "Inefficient paper-based record keeping leading to delays and potential data loss.",
      "Manual appointment scheduling causing booking conflicts and administrative burden.",
      "Lack of centralized patient data for comprehensive treatment planning.",
    ],
    architectureFeatures: [
      {
        title: "Secure Cloud Infrastructure",
        description:
          "Hosted on a secure cloud platform ensuring high availability and data protection compliant with healthcare standards.",
      },
      {
        title: "Intuitive User Interface",
        description:
          "Designed for ease of use by dental professionals, minimizing training time and maximizing adoption.",
      },
      {
        title: "Integrated Scheduling Module",
        description:
          "Automated appointment booking and reminders, reducing no-shows and optimizing clinic flow.",
      },
    ],
    testimonial: {
      quote:
        "Dr. Whiten Lighten transformed my smile completely. The professionalism and attention to detail is unmatched. I feel confident on camera every day!",
      author: "Made Of Roses",
      authorTitle: "TV Host",
    },
    featured: false,
  },
  {
    id: 4,
    title: "PalmTechnIQ E-Learning Platform",
    slug: "palmtechniq-e-learning",
    description:
      "An interactive e-learning platform offering diverse tech courses, from web development to cybersecurity, with hands-on projects and expert instructors.",
    longDescription:
      "Developed a comprehensive e-learning platform for PalmTechnIQ, providing a wide range of technology courses. The platform features interactive lessons, hands-on projects, and a user-friendly interface to facilitate learning for aspiring tech professionals. It supports various learning paths, from web development to cybersecurity, and is designed to be beginner-friendly.",
    image: "/palmtechniq-e-learning.png", // Placeholder image
    gallery: [],
    category: "Education",
    tags: [
      "React",
      "Next.Js",
      "Server Action",
      "Postgresql",
      "E-Learning",
      "LMS",
      "Web Development",
    ],
    liveUrl: "https://www.palmtechniq.com",
    githubUrl: "https://github.com/Emeka-ignatius/palmtechniq-v2.git", // Placeholder for now
    challenge:
      "To create a robust and engaging online learning environment that can host multiple tech courses and cater to a diverse student base, from beginners to advanced learners.",
    solution:
      "Built a scalable LMS with interactive course modules, progress tracking, and integrated assessment tools. The platform emphasizes hands-on learning and provides a seamless educational experience.",
    results: [
      { value: "100+", label: "LEARNERS" },
      { value: "Expert", label: "INSTRUCTORS" },
      { value: "Cutting-edge", label: "CURRICULUM" },
    ],
    year: "2024",
    painPoints: [
      "Lack of an centralized platform for diverse tech education offerings.",
      "Difficulty in providing interactive and engaging learning experiences online.",
      "Need for a scalable solution to accommodate a growing number of courses and students.",
    ],
    architectureFeatures: [
      {
        title: "Modular Course Structure",
        description:
          "Enables easy creation and management of diverse courses with flexible learning paths.",
      },
      {
        title: "Interactive Learning Modules",
        description:
          "Incorporates quizzes, coding challenges, and multimedia content for engaging education.",
      },
      {
        title: "Scalable Backend",
        description:
          "Designed to support a large number of concurrent users and extensive course content without performance degradation.",
      },
    ],
    testimonial: {
      quote:
        "I would not have gotten ready for a web developer position if I hadn\\'t attended the PalmTechnIQ courses. I strongly recommend you try a course with them.",
      author: "Lekan John",
      authorTitle: "Frontend Developer",
    },
    featured: true,
  },
  {
    id: 5,
    title: "Hygia Pro Services Booking Platform",
    slug: "hygia-pro-services",
    description:
      "A streamlined online booking platform for professional cleaning services, offering seamless scheduling, secure payments, and meticulous service delivery for homes and businesses.",
    longDescription:
      "Hygia Pro Services offers a premium online booking platform for a wide range of professional cleaning services, including residential, commercial, post-construction, and Airbnb cleaning. The platform is designed for ease of use, allowing customers to quickly choose services, select dates and times, and make secure payments. It emphasizes punctuality, eco-friendly products, and highly vetted staff to ensure an exceptional customer experience.",
    image: "/hygia-pro-services.png", // Placeholder image
    gallery: [],
    category: "Service Booking",
    tags: [
      "Next.js",
      "React",
      "Booking System",
      "Payment Gateway",
      "Service Management",
    ],
    liveUrl: "https://www.hygiaproservices.com/",
    githubUrl: "https://github.com/hygiaproservices/hygiapro-services-ltd", // Placeholder for now
    challenge:
      "To create an efficient and user-friendly online booking system for cleaning services that can manage diverse service offerings, flexible scheduling, and secure payment processing.",
    solution:
      "Developed a robust booking engine with a customizable service catalog, real-time availability management, and integrated Paystack for secure transactions. The platform significantly improved booking efficiency and customer satisfaction.",
    results: [
      { value: "50+", label: "HAPPY CLIENTS" },
      { value: "80%", label: "SATISFACTION RATE" },
      { value: "2+", label: "YEARS EXPERIENCE" },
    ],
    year: "2026",
    painPoints: [
      "Manual booking processes leading to scheduling conflicts and administrative overhead.",
      "Lack of a centralized platform for customers to view services, check availability, and book online.",
      "Challenges in managing payments securely and transparently for various cleaning services.",
    ],
    architectureFeatures: [
      {
        title: "Intuitive Booking Flow",
        description:
          "Designed a simple, four-step booking process for optimal user experience and conversion.",
      },
      {
        title: "Real-time Availability Management",
        description:
          "Ensures accurate scheduling and prevents overbooking by dynamically updating service slot availability.",
      },
      {
        title: "Secure Payment Integration",
        description:
          "Seamless integration with Paystack for secure and transparent online payment processing.",
      },
    ],
    testimonial: {
      quote:
        "Hygia Pro Services has redefined what I expect from a cleaning service. The attention to detail is remarkable—every corner, every surface is treated with care.",
      author: "Adaeze Okonkwo",
      authorTitle: "Homeowner, Lekki",
    },
    featured: false,
  },
  {
    id: 6,
    title: "MiPlus Entertainment E-commerce",
    slug: "miplus-entertainment",
    description:
      "An e-commerce platform specializing in premium home entertainment systems, smart TVs, and audio solutions, offering a curated selection of innovative products.",
    longDescription:
      "MiPlus is an e-commerce platform dedicated to bringing high-quality home entertainment products to customers. It features a wide range of smart TVs, soundbars, home theater systems, and gaming audio solutions. The platform focuses on combining innovation, quality, and style, providing customers with cutting-edge products that enhance their lifestyle and amplify every entertainment moment.",
    image: "/miplus-entertainment.png", // Placeholder image
    gallery: [],
    category: "E-Commerce",
    tags: [
      "Next.js",
      "React",
      "E-commerce",
      "Audio Visual",
      "Home Entertainment",
    ],
    liveUrl: "https://miplus.com.ng/",
    githubUrl: "https://github.com/mi-plus/miplus-product-showcase", // Placeholder for now
    challenge:
      "To create an engaging e-commerce experience for premium home entertainment products, highlighting innovation and quality while ensuring a smooth purchasing process.",
    solution:
      "Developed a visually appealing product showcase with detailed specifications and high-quality imagery. Implemented a straightforward inquiry and purchase flow, emphasizing customer focus and product innovation.",
    results: [
      { value: "Premium", label: "QUALITY PRODUCTS" },
      { value: "Customer", label: "FOCUSED SERVICE" },
      { value: "Cutting-edge", label: "INNOVATION" },
    ],
    year: "2025",
    painPoints: [
      "Limited online presence for high-end home entertainment systems.",
      "Difficulty in conveying product quality and innovation through standard e-commerce templates.",
      "Need for a personalized customer experience for premium product inquiries and purchases.",
    ],
    architectureFeatures: [
      {
        title: "Rich Product Content Management",
        description:
          "System to manage detailed product descriptions, high-resolution images, and multimedia for an immersive shopping experience.",
      },
      {
        title: "Streamlined Inquiry System",
        description:
          "Integrated WhatsApp inquiry and contact forms for personalized customer service and sales.",
      },
      {
        title: "Responsive Design",
        description:
          "Ensures an optimal viewing and shopping experience across all devices, from desktop to mobile.",
      },
    ],
    testimonial: {
      quote:
        "MI+ has transformed my living room into a true entertainment hub. The quality of their products and the seamless experience are unmatched.",
      author: "Happy Customer",
      authorTitle: "Home Entertainment Enthusiast",
    },
    featured: false,
  },
  {
    id: 7,
    title: "Lumina DPM - Digital Parish Manager",
    slug: "lumina-dpm",
    description:
      "The world's first Digital Parish Management platform, transforming how parishes operate with tools for donations, mass intentions, and community engagement.",
    longDescription:
      "Lumina DPM is a revolutionary platform designed to modernize parish operations. It offers a comprehensive suite of tools for parishioners to connect with their church, book mass intentions, make donations, and stay updated. For parishes, it provides robust management features for parishioners, donations, events, and communications, aiming to increase engagement and streamline administrative tasks. The platform also caters to dioceses with enterprise solutions for overseeing multiple parishes and managing resources at a broader level.",
    image: "/lumina-dpm.png", // Placeholder image
    gallery: [],
    category: "SaaS & Community",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Digital Giving",
      "Community Management",
      "SaaS",
    ],
    liveUrl: "https://dpm.luminacorp.org/",
    githubUrl: "#", // Placeholder for now
    challenge:
      "To digitize and streamline the complex administrative and community engagement processes of religious parishes, moving away from outdated manual systems.",
    solution:
      "Developed a comprehensive DPM platform with role-based access for parishioners, parishes, and dioceses, integrating features like online donations, event management, and communication tools. Focused on user-friendliness and security.",
    results: [
      { value: "40%", label: "INCREASE IN GIVING" },
      { value: "15hrs", label: "SAVED WEEKLY" },
      { value: "60%", label: "MORE ENGAGEMENT" },
    ],
    year: "2025",
    painPoints: [
      "Outdated manual systems leading to inefficiencies in parish administration and record-keeping.",
      "Difficulty in engaging parishioners and facilitating digital donations.",
      "Lack of centralized management tools for dioceses overseeing multiple parishes.",
    ],
    architectureFeatures: [
      {
        title: "Modular SaaS Architecture",
        description:
          "Built on a scalable SaaS model to serve individual parishioners, parishes, and entire dioceses with tailored functionalities.",
      },
      {
        title: "Secure Payment & Donation System",
        description:
          "Integrated secure payment gateways for seamless and transparent online donations and financial management.",
      },
      {
        title: "Real-time Communication & Event Management",
        description:
          "Features for instant announcements, event scheduling, and livestreaming to keep the community connected and informed.",
      },
    ],
    testimonial: {
      quote:
        "Lumina has revolutionized how our parish connects with its members and manages its operations. The increase in engagement and donations has been remarkable.",
      author: "Father Michael",
      authorTitle: "Parish Priest",
    },
    featured: false,
  },
  {
    id: 8,
    title: "Scents & Sparkle Atelier",
    slug: "scents-and-sparkle",
    description:
      "A premium handcrafted candle and home fragrance brand focusing on intentional scents and aesthetic appeal, offering a luxurious sensory experience.",
    longDescription:
      "Scents & Sparkle Atelier is an e-commerce platform dedicated to offering exquisite handcrafted candles and home fragrances. The brand emphasizes intentional scent crafting, using unique blends like Sweet Lychee, Fruiti, Love Spell, and Caramel Sundae. The platform provides a visually appealing and immersive shopping experience, highlighting the artisanal quality and luxurious nature of its products. It aims to transform spaces and elevate moods through carefully curated fragrances.",
    image: "/scents-and-sparkle.png", // Placeholder image
    gallery: [],
    category: "E-Commerce & Lifestyle",
    tags: [
      "React",
      "Framer Motion",
      "E-commerce",
      "Branding",
      "Lifestyle",
      "Web Design",
    ],
    liveUrl: "https://scentsandsparkleatelier.vercel.app/",
    githubUrl: "https://github.com/iscedcs/scentsandsparkleatelier", // Placeholder for now
    challenge:
      "To create an online presence that effectively conveys the luxury, artistry, and intentionality behind a handcrafted fragrance brand, providing an immersive user experience.",
    solution:
      "Developed a visually rich e-commerce website with elegant design, high-quality product photography, and engaging descriptions that tell the story of each scent. Implemented smooth animations and transitions to enhance the user's sensory journey.",
    results: [
      { value: "Premium", label: "BRAND POSITIONING" },
      { value: "High", label: "CUSTOMER ENGAGEMENT" },
      { value: "Unique", label: "PRODUCT STORYTELLING" },
    ],
    year: "2025",
    painPoints: [
      "Generic home fragrance options lacking unique identity and intentionality.",
      "Difficulty in translating the sensory experience of fragrances into an online shopping environment.",
      "Need for a strong brand narrative and visual appeal to stand out in a competitive market.",
    ],
    architectureFeatures: [
      {
        title: "Immersive UI/UX Design",
        description:
          "Crafted a visually stunning and intuitive interface that reflects the luxury and artistry of the brand.",
      },
      {
        title: "Dynamic Product Showcase",
        description:
          "Utilized high-resolution imagery and interactive elements to highlight product details and unique scent profiles.",
      },
      {
        title: "Seamless E-commerce Integration",
        description:
          "Implemented a smooth and secure shopping cart and checkout process for a premium purchasing experience.",
      },
    ],
    testimonial: {
      quote:
        "The website perfectly captures the essence of our brand. It's not just a store; it's an experience that truly reflects the quality of our scents.",
      author: "Founder",
      authorTitle: "Scents & Sparkle Atelier",
    },
    featured: false,
  },
  {
    id: 9,
    title: "PennyPlan - The Money Diary That Listens",
    slug: "pennyplan",
    description:
      "A money diary that logs spending from typed text, voice notes in your own language, or forwarded bank alerts, then tells you what is safe to spend today.",
    longDescription:
      "PennyPlan v2 is a ground-up rebuild of the original budgeting app, reimagined as a money diary for how people actually spend. Money moves through mobile wallets, bank apps, cash, and community savings circles such as ajo, so the diary pulls all of it into one place instead of asking users to maintain a spreadsheet.\n\nEntries can be typed in plain language (\"rice 4500\"), spoken in English, Pidgin, Yoruba, Igbo, or Hausa, logged over WhatsApp, or created automatically by forwarding a bank alert. A daily safe-to-spend figure, derived from a weekly limit and built for irregular income, shows what is left without any budgeting setup, and spending insights flag shifts such as rising weekly transport costs. PennyPlan never asks for bank logins and never holds funds. An organisations tier lets cooperatives, employers, and microfinance banks give members a diary while seeing only anonymous group trends.",
    image: "/pennyplan-v2.png",
    gallery: [],
    category: "FinTech",
    tags: [
      "Next.js",
      "TypeScript",
      "Voice Logging",
      "WhatsApp Integration",
      "Bank Alert Parsing",
      "PWA",
      "Offline Sync",
    ],
    liveUrl: "https://pennyplan.com.ng/",
    githubUrl: "https://github.com/Emeka-ignatius/penny-plan",
    challenge:
      "Traditional budgeting apps demand constant manual entry and assume steady monthly salaries, so people with irregular income, split across wallets, banks, cash, and community savings, abandon them within weeks.",
    solution:
      "Rebuilt PennyPlan around zero-friction capture: natural-language and multilingual voice entry, WhatsApp logging, bank alert parsing, and offline-first sync, paired with a single safe-to-spend number that replaces category-by-category budgeting.",
    results: [
      { value: "5 Languages", label: "VOICE LOGGING" },
      { value: "<1 Min", label: "TO FIRST ENTRY" },
      { value: "Daily", label: "SAFE-TO-SPEND FIGURE" },
    ],
    year: "2026",
    painPoints: [
      "Fragmented money: spending is scattered across bank apps, mobile wallets, cash, and community savings, so no one place shows where it all went.",
      "High-effort tracking: forms and category pickers make daily logging a chore that people stop doing.",
      "Salary-based budgets: irregular and weekly income breaks the monthly-budget model most finance apps assume.",
    ],
    architectureFeatures: [
      {
        title: "Multi-Channel Capture",
        description:
          "Typed natural language, voice in English, Pidgin, Yoruba, Igbo, and Hausa, WhatsApp messages, and forwarded bank alerts all resolve into the same structured diary entry, with undo by reply.",
      },
      {
        title: "Safe-to-Spend Engine",
        description:
          "Turns a weekly limit and logged spending into one daily figure designed for irregular income, with insights that flag changes in spending patterns.",
      },
      {
        title: "Privacy-First Organisations Tier",
        description:
          "Cooperatives, employers, and microfinance banks can offer members a diary and see only anonymised group trends, never individual entries, with no bank logins or held funds.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
  {
    id: 10,
    title: "Blessing - Visionary Architecture Studio Portfolio",
    slug: "architect-blessing",
    description:
      "An award-winning architecture studio portfolio showcasing sustainable designs and innovative spatial solutions, transforming spaces and creating dreams.",
    longDescription:
      "This portfolio website for Blessing Architecture Studio highlights an award-winning architect specializing in sustainable design and client-centered solutions. The site showcases a range of projects, from floating pavilions to vertical forest residences, emphasizing innovative solutions, a commitment to a sustainable future, and the emotional connection spaces evoke. It serves as a digital representation of the studio's philosophy: where art meets function to create environments that inspire.",
    image: "/architect-blessing.png", // Placeholder image
    gallery: [],
    category: "Portfolio & Design",
    tags: [
      "Next.js",
      "TailwindCSS",
      "Architecture",
      "Sustainable Design",
      "3D Visualization",
      "Portfolio",
    ],
    liveUrl: "https://architect-blessing-website-design-beta.vercel.app/",
    githubUrl: "https://github.com/Emeka-ignatius/architect-website", // Placeholder for now
    challenge:
      "To create a sophisticated and visually compelling online portfolio that effectively communicates the architect's unique design philosophy, innovative projects, and commitment to sustainability.",
    solution:
      "Developed a modern, responsive website with a clean aesthetic, high-quality imagery of projects, and clear articulation of the architect's vision. Incorporated smooth navigation and engaging content to showcase expertise and attract potential clients.",
    results: [
      { value: "6+", label: "YEARS EXPERIENCE" },
      { value: "20+", label: "PROJECTS COMPLETED" },
      { value: "12", label: "DESIGN AWARDS" },
    ],
    year: "2024",
    painPoints: [
      "Difficulty in showcasing complex architectural projects and design philosophies effectively online.",
      "Need for a professional and visually appealing platform to attract high-profile clients.",
      "Challenges in conveying the unique value proposition of sustainable and innovative architectural design.",
    ],
    architectureFeatures: [
      {
        title: "Immersive Project Galleries",
        description:
          "High-resolution image and video galleries to showcase architectural projects in detail, emphasizing design and aesthetics.",
      },
      {
        title: "Clear Design Philosophy Articulation",
        description:
          "Dedicated sections to explain the architect's approach to sustainable design, innovation, and client-centered solutions.",
      },
      {
        title: "Responsive and Elegant UI",
        description:
          "Ensures a premium viewing experience across all devices, reflecting the quality and sophistication of the architectural work.",
      },
    ],
    testimonial: {
      quote:
        "Blessing's designs are not just buildings; they are experiences. This website beautifully captures the essence of their visionary work.",
      author: "Client Testimonial",
      authorTitle: "Real Estate Developer",
    },
    featured: false,
  },
  {
    id: 11,
    title: "ISCE Connect - Digital Networking Platform",
    slug: "isce-connect",
    description:
      "A modern digital networking platform that replaces paper business cards with smart profiles shared through NFC, QR codes, and links, with no app required for recipients.",
    longDescription:
      "ISCE Connect is a Next.js-powered platform designed to help professionals and teams share their identity instantly through digital profiles. Users can present contact details, social links, files, videos, and booking options in one customizable profile that updates in real time.\n\nThe product supports flexible sharing channels including NFC smart devices, online and offline QR modes, and direct profile links, making networking frictionless across events, meetings, and everyday interactions. It is built with a scalable architecture focused on performance, reliability, and secure profile management.",
    image: "/connect.jpeg",
    gallery: [],
    category: "SaaS & Networking",
    tags: [
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Digital Identity",
      "QR/NFC",
      "Profile Management",
    ],
    liveUrl: "https://www.isce.app/",
    githubUrl: "https://github.com/iscedcs/connect-web",
    challenge:
      "To build a seamless networking experience that works across devices and contexts while eliminating dependence on physical cards, reducing sharing friction, and keeping profile information consistently up to date.",
    solution:
      "Built a modular web platform with customizable profile blocks, multi-channel sharing (NFC, online/offline QR, and links), and a responsive UX optimized for both profile owners and recipients. This enabled instant, app-free sharing while preserving strong usability and platform stability.",
    results: [
      { value: "1K+", label: "ACTIVE USERS" },
      { value: "10K+", label: "CONNECTIONS MADE" },
      { value: "99.9%", label: "UPTIME" },
    ],
    year: "2026",
    painPoints: [
      "Paper business cards are easily lost, quickly outdated, and difficult to track for real networking outcomes.",
      "Traditional contact sharing methods create friction across events and reduce conversion from first interaction to follow-up.",
      "Many digital alternatives require app installs, limiting accessibility for first-time recipients.",
    ],
    architectureFeatures: [
      {
        title: "Modular Profile System",
        description:
          "Flexible profile modules for contacts, links, socials, files, videos, meetings, and forms tailored to different professional use cases.",
      },
      {
        title: "Multi-Channel Sharing Layer",
        description:
          "Support for NFC devices, online and offline QR codes, and direct links to ensure reliable sharing in both connected and low-connectivity scenarios.",
      },
      {
        title: "Scalable Next.js Platform",
        description:
          "Built with Next.js App Router and TypeScript for maintainability, performance, and consistent delivery across mobile and desktop environments.",
      },
    ],
    testimonial: {
      quote:
        "Connect has completely transformed how our team networks at events. We moved from paper cards to instant digital sharing and saw stronger follow-up outcomes.",
      author: "Chinedu Eze",
      authorTitle: "CEO, TechBridge Africa",
    },
    featured: true,
  },
  {
    id: 12,
    title: "ISCE Store",
    slug: "isce-store",
    description:
      "A modern, full-featured e-commerce platform built with Next.js for selling custom products with integrated payment processing, order tracking, and multi-role user management.",
    longDescription:
      "ISCE Store is a production-ready e-commerce platform built to streamline custom merchandise sales. The application features a dynamic product customizer allowing customers to choose colors, upload custom designs via AWS S3, and preview changes. It integrates Paystack for secure transaction processing, features a robust multi-step checkout flow, and provides real-time order tracking via a visual progress timeline. For site managers, it includes comprehensive admin and superadmin dashboards to manage orders, invoices, and company wallets.",
    image: "/store.png",
    gallery: [],
    category: "E-Commerce & SaaS",
    tags: [
      "Next.js",
      "TypeScript",
      "React 19",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Paystack",
      "AWS S3",
      "Resend",
      "GIGL Integration",
    ],
    liveUrl: "https://store.isce.tech",
    githubUrl: "https://github.com/iscedcs/isce-tech-store-web",
    challenge:
      "Designing a cohesive checkout experience that handles asynchronous payment confirmations, custom design file uploads, and validation of user addresses in a serverless environment without degrading page responsiveness.",
    solution:
      "Leveraged AWS S3 presigned URLs for secure client-side design uploads, integrated a robust multi-step checkout state machine, and utilized Paystack webhooks to reliably update transaction statuses asynchronously in a Neon serverless PostgreSQL database.",
    results: [
      { value: "Paystack", label: "SECURE PAYMENTS" },
      { value: "Real-time", label: "ORDER TRACKING" },
      { value: "Dynamic", label: "PRODUCT CUSTOMIZATION" },
    ],
    year: "2026",
    painPoints: [
      "Friction in custom product ordering: Traditional stores struggle to handle custom design uploads and color options seamlessly during checkout.",
      "Lack of status transparency: Customers often complain about not knowing where their orders are in the processing/shipping queue.",
      "Fragmented admin visibility: Admins lacked a unified view to track payment verification, update fulfillment states, and generate invoices.",
    ],
    architectureFeatures: [
      {
        title: "Dynamic Product Customizer",
        description:
          "Interactive client-side controls for color selection and custom design image uploads mapped to individual order items.",
      },
      {
        title: "Role-Based Portal Access",
        description:
          "Granular separation of duties between standard customers, order-fulfillment Admins, and Superadmins managing corporate wallets and invoices.",
      },
      {
        title: "Event-Driven Payment Lifecycles",
        description:
          "Webhook verification systems that automatically handle payment confirmations, database updates, and transactional email triggers.",
      },
    ],
    testimonial: {
      quote:
        "The customizer and order tracking pipeline completely removed our communication overhead. Customers know exactly what they are getting and where their order stands.",
      author: "Victor Itodo",
      authorTitle: "Product Manager",
    },
    featured: true,
  },
  {
    id: 13,
    title: "Ministry of Transport Platform",
    slug: "ministry-of-transport",
    description:
      "A public services portal and administrative dashboard for transit operations, motor park registration, and compliance management.",
    longDescription:
      "The Ministry of Transport Platform is a comprehensive digital GovTech solution designed for regulating state transportation networks. Built as a high-performance Next.js portal, it facilitates motor park registration and inspection workflows, Mass Transit terminal administration, and accident vehicle reporting (AVIR). The application features custom JWT-based authentication across nine distinct roles—ranging from external park owners to transit operators, inspectors, and the Commissioner—providing secure auditing, Paystack fee collection, and AWS S3 document management for verified operators.",
    image: "/ministryoftransport.png",
    gallery: [],
    category: "GovTech & Transit",
    tags: [
      "Next.js",
      "TypeScript",
      "React 19",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Neon Database",
      "JWT Authentication",
      "AWS S3",
      "Paystack",
      "AVIR Compliance",
    ],
    liveUrl: "https://mot.anambrastate.gov.ng",
    githubUrl: "https://github.com/iscedcs/ministry-of-transport-web.git",
    challenge:
      "Coordinating complex regulatory workflows across nine distinct user roles with varying permissions, while managing secure upload of large infrastructure photos and corporate credentials without introducing security vulnerabilities or slowing down the serverless backend.",
    solution:
      "Designed a custom role-based access control (RBAC) middleware layer using Jose for lightweight token verification, integrated Neon serverless PostgreSQL for robust relational indexing, and leveraged S3 pre-signed URLs to offload high-volume file uploads directly from the client.",
    results: [
      { value: "GovTech", label: "PUBLIC SERVICES PORTAL" },
      { value: "Form 0051", label: "AVIR COMPLIANCE" },
      { value: "9 Roles", label: "RBAC WORKFLOWS" },
    ],
    year: "2026",
    painPoints: [
      "Manual park registration: Intending private park owners struggled with slow, paperwork-heavy approval processes that lacked transparency.",
      "Regulatory compliance overhead: Inspecting and licensing motor parks required manual checklists that were prone to errors and lost records.",
      "Unstructured accident reporting: Standard Government Form 0051 (AVIR) was historically processed on paper, delaying mechanical assessments and legal reporting.",
    ],
    architectureFeatures: [
      {
        title: "Jose JWT Authentication",
        description:
          "Lightweight custom auth middleware facilitating role-based route protection across 9 administrative and applicant divisions.",
      },
      {
        title: "Neon Serverless Persistence",
        description:
          "PostgreSQL instance managed via Prisma ORM for tracking registrations, audit logs, and fee payments.",
      },
      {
        title: "S3 Direct Document Uploads",
        description:
          "Secure storage system for corporate certificates and physical park photos required for inspector verification.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
  {
    id: 14,
    title: "MayRock Family Psychiatry Booking Platform",
    slug: "mayrock-family-psychiatry",
    description:
      "The marketing site and patient booking platform for an outpatient psychiatric practice in Texas, with a custom scheduling wizard, self-pay payment verification, and automated ICD-10 superbill generation.",
    longDescription:
      "MayRock Family Psychiatry is a board-certified PMHNP practice serving children (6+), teens, and adults through statewide Texas telehealth and an in-person office in McKinney. The platform pairs a calm, trust-first public site with a complete booking engine and a private admin dashboard that runs the practice's front desk.\n\nPatients explore services by life stage and condition, take a two-minute self-check, then move through a booking wizard that captures appointment type, telehealth or in-person preference, Texas telehealth informed consent, and self-pay payment proof. Behind it, the practice manages availability by day type, approves requests, verifies Zelle and Venmo payments, and issues itemized PDF superbills with ICD-10 and CPT codes so self-pay patients can claim out-of-network reimbursement. The site is installable as a PWA for one-tap booking and telehealth access.",
    image: "/mayrock-family-psychiatry.png",
    gallery: [],
    category: "Healthcare",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "React PDF",
      "Resend",
      "GSAP",
      "PWA",
      "Local SEO",
    ],
    liveUrl: "https://www.mayrockpsychiatry.com",
    githubUrl: "#", // Placeholder for now
    challenge:
      "People searching for psychiatric care arrive anxious and unsure where to start, so every extra step costs the practice a patient. The practice also had no single place to manage availability, approve bookings, confirm self-pay payments, and produce the insurance paperwork patients needed.",
    solution:
      "Built a conversion-focused public site with a two-minute self-check and a multi-step booking wizard that handles state licensure, visit type, telehealth consent, and payment proof in one flow, backed by an admin dashboard for availability, approvals, payment verification, and one-click superbill PDFs.",
    results: [
      { value: "2-Min", label: "SELF-CHECK TO BOOKING" },
      { value: "ICD-10", label: "AUTOMATED SUPERBILLS" },
      { value: "Statewide", label: "TEXAS TELEHEALTH" },
    ],
    year: "2026",
    painPoints: [
      "High-friction intake: prospective patients had no guided path from a first worry to a booked evaluation, losing people at the moment they were ready to ask for help.",
      "Manual front desk: availability, booking approvals, and self-pay payment confirmation were handled by hand across phone, email, and messaging apps.",
      "Insurance paperwork: self-pay patients needed itemized superbills with diagnosis and procedure codes for out-of-network claims, previously produced manually for every visit.",
    ],
    architectureFeatures: [
      {
        title: "Multi-Step Booking Wizard",
        description:
          "Guided intake capturing visit type, telehealth or in-person preference, Texas telehealth informed consent, and self-pay payment proof in a single validated flow.",
      },
      {
        title: "Superbill PDF Generation",
        description:
          "Server-side React PDF pipeline producing itemized superbills with ICD-10 diagnosis and CPT procedure codes for out-of-network reimbursement.",
      },
      {
        title: "Practice Admin Dashboard",
        description:
          "Authenticated console for managing telehealth and in-office day types, approving appointment requests, verifying payments, and triggering patient notifications.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
  {
    id: 15,
    title: "Ecclesia DPM - Digital Parish Manager",
    slug: "ecclesia-dpm",
    description:
      "A multi-tenant SaaS platform giving every Catholic parish its own branded digital home, with daily liturgy, Mass livestreaming, intentions, appointments, and secure recurring giving.",
    longDescription:
      "Ecclesia is a Digital Parish Manager built as a multi-tenant product: one platform, a branded space per parish, and a subscription that scales from a single outstation to a multi-parish diocese. Parishioners find their own congregation through a parish directory and see only its events, updates, and stewardship opportunities.\n\nThe platform opens on the day's liturgy — gospel, first reading, psalm, liturgical season and colour — refreshed daily against the Church calendar, with a community feed for reflections and prayer intentions. Parishes get Mass intentions, priest appointment scheduling for confession and counselling, event registration, volunteer sign-ups, announcements with push notifications, livestreamed Mass with interactive chat, and digital giving by card, bank transfer, USSD, and direct debit through Paystack and Flutterwave. Plans run from a free tier for small outstations to enterprise rollouts for dioceses, with CSV-based migration for existing parish records.",
    image: "/ecclesia-dpm.png",
    gallery: [],
    category: "SaaS & Community",
    tags: [
      "Next.js",
      "TypeScript",
      "Multi-Tenant SaaS",
      "Paystack",
      "Flutterwave",
      "Recurring Billing",
      "Live Streaming",
      "Push Notifications",
      "Liturgical Calendar",
    ],
    liveUrl: "https://ecclesialight.com",
    githubUrl: "#", // Placeholder for now
    challenge:
      "Parish life runs on work that does not scale by hand — intentions, bulletins, appointment requests, volunteer rotas, and the collection — while no single parish can justify its own developer or its own platform.",
    solution:
      "Built one multi-tenant platform where each parish gets a branded, data-isolated space, combined daily liturgical content and livestreaming to keep parishioners engaged between services, and layered subscription tiers so the same product serves a small outstation and a full diocese.",
    results: [
      { value: "Multi-Tenant", label: "PARISH-SCOPED DATA" },
      { value: "Daily", label: "LITURGY & READINGS" },
      { value: "4 Channels", label: "DIGITAL GIVING" },
    ],
    year: "2026",
    painPoints: [
      "Disconnected communities: parishioners who travel, move, or cannot attend in person lose touch with their parish entirely.",
      "Manual parish office: Mass intentions, announcements, appointments, and volunteer coordination were tracked on paper and in group chats.",
      "Opaque stewardship: cash-only collections left parishes without reconciled records or any way to support recurring giving.",
    ],
    architectureFeatures: [
      {
        title: "Multi-Tenant Parish Isolation",
        description:
          "Each parish gets a branded space with its own members, events, and records, scoped and access-controlled so no data crosses tenant boundaries.",
      },
      {
        title: "Liturgical Content Engine",
        description:
          "Daily readings, psalm, gospel, saint reflections, and liturgical season and colour, resolved against the Church calendar and surfaced on every parish home page.",
      },
      {
        title: "Multi-Gateway Giving",
        description:
          "One-off and recurring donations through Paystack and Flutterwave, covering card, bank transfer, USSD, and direct debit, alongside tiered subscription billing.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
  {
    id: 16,
    title: "Richards Consultant - Brokerage & Market Analysis",
    slug: "richards-consultant",
    description:
      "A credibility-first website for an agent, broker, and analyst firm in wholesale electronic markets, with a market ticker, expertise pages, and consultation booking.",
    longDescription:
      "Richards Consultant is a brokerage, agency, and market analysis firm based in London, Ontario, serving businesses that need volume moved and markets read. The site is designed to feel like a trading desk: a deep navy and gold palette, an editorial serif headline, and a scrolling market ticker in monospaced type that sets the tone before a visitor reads a word.\n\nThe site explains the three service lines of brokerage, agency, and market analysis, and the markets they cover: industrial metals, wholesale energy, electronic components, agricultural goods, freight and logistics, chemicals, packaging, and cross-border trade. A gallery of ports, skylines, and trading screens adds visual weight, and a clear Book a consultation call to action offers a free 30-minute discussion, so a visitor can go from first impression to a scheduled conversation in a couple of clicks.",
    image: "/richardanalyst.png",
    gallery: [],
    category: "Business & Finance",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Editorial Design",
      "Consultation Booking",
      "SEO",
    ],
    liveUrl: "https://www.richardsanalyst.ca",
    githubUrl: "#", // Placeholder for now
    challenge:
      "A solo consultancy selling trust to B2B buyers needs to look established the moment a prospect lands, and make the next step, a conversation, obvious, without a large team or a heavy corporate site.",
    solution:
      "Designed a restrained, editorial brand system with a trading-desk ticker, clearly separated service and market-coverage pages, and a persistent booking call to action, so prospects understand the offer quickly and can book a free consultation.",
    results: [
      { value: "3 Services", label: "BROKERAGE, AGENCY, ANALYSIS" },
      { value: "8 Markets", label: "SECTORS COVERED" },
      { value: "30-Min", label: "FREE CONSULTATION" },
    ],
    year: "2026",
    painPoints: [
      "Trust gap: B2B buyers move volume only with firms that look credible, and a generic template does not signal market expertise.",
      "Unclear offer: brokerage, agency, and analysis are easily confused, so prospects could not tell which service fit their need.",
      "Friction to first contact: no direct path from interest to a scheduled conversation.",
    ],
    architectureFeatures: [
      {
        title: "Trading-Desk Brand System",
        description:
          "Navy and gold palette, serif display type, and monospaced data styling that make the site feel like a market terminal rather than a brochure.",
      },
      {
        title: "Market Ticker",
        description:
          "Animated scrolling ticker of illustrative market figures, clearly labelled as sample data, that conveys market fluency at a glance.",
      },
      {
        title: "Consultation Booking Flow",
        description:
          "Persistent Book call to action in the header and hero that leads to a free 30-minute consultation request.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
  {
    id: 17,
    title: "De-Foodies City Hub - Food Ordering & Meal Plans",
    slug: "de-foodies-city-hub",
    description:
      "An online ordering experience for a Nigerian food business, with a categorised menu, signature combos, a slide-out cart, and weekly meal plans.",
    longDescription:
      "De-Foodies City Hub sells authentic Nigerian food online. The ordering interface leads with signature combos, then lets customers filter the menu by rice, spaghetti, protein, and extras, and build an order in a slide-out cart without losing their place.\n\nBeyond one-off orders, a meal plan flow walks customers through choosing meals per week, a delivery schedule, and the dishes themselves, with a plan summary that shows the total per delivery up front. The platform is in pre-launch, with a coming soon page on its domain until it opens.",
    image: "/de-foodies-city-hub.png",
    gallery: [],
    category: "Food & E-commerce",
    tags: ["Next.js", "Online Ordering", "Shopping Cart", "Meal Plans"],
    liveUrl: "https://www.defoodiescityhub.com/",
    githubUrl: "#", // Placeholder for now
    challenge:
      "A food business needs customers to get from craving to order quickly, while also giving regulars a way to plan their meals for the week without ordering from scratch each time.",
    solution:
      "Designed an image-led menu with category filters and a slide-out cart for quick orders, alongside a step-by-step meal plan builder with transparent pricing for recurring customers.",
    results: [
      { value: "5", label: "MENU CATEGORIES" },
      { value: "3-Step", label: "MEAL PLAN BUILDER" },
      { value: "Pre-Launch", label: "CURRENT STATUS" },
    ],
    year: "2026",
    painPoints: [
      "Slow ordering: customers need to see dishes and prices at a glance, not ask for a menu.",
      "Repeat effort: regulars have no easy way to arrange meals for the week ahead.",
      "Unclear totals: plan and delivery costs need to be visible before a customer commits.",
    ],
    architectureFeatures: [
      {
        title: "Categorised Visual Menu",
        description:
          "Signature combos up front with filters for rice, spaghetti, protein, and extras, each item showing its price and preparation time.",
      },
      {
        title: "Slide-Out Cart",
        description:
          "Customers add items and review their order in a side panel without leaving the menu.",
      },
      {
        title: "Meal Plan Builder",
        description:
          "A guided flow for meals per week, delivery schedule, and dish selection, with a running plan summary.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
  {
    id: 18,
    title: "Seed of Success Foundation - Charity Website",
    slug: "seed-of-success-foundation",
    description:
      "A website for a UK-registered charity building St Perpetua Hospital in Abajah, Imo State, with a construction day counter and clear ways to get involved.",
    longDescription:
      "Seed of Success Foundation is a registered charity in England and Wales working to transform healthcare in Abajah and the wider Orlu Province of Imo State, Nigeria, by establishing and supporting St Perpetua Hospital, a new 50-bed facility.\n\nThe site tells that story with a warm editorial design: the need, the link between Orlu and England, the construction timeline, and a counter showing how many days building has been under way since 29 January 2026. Dedicated pages cover the charity, its hospital and medical outreach work, and the ways supporters can pray, give, fundraise, volunteer, or sponsor. The site is in pre-launch, with a coming soon page on its domain until it opens.",
    image: "/seed-of-success-foundation.png",
    gallery: [],
    category: "Non-Profit",
    tags: ["Next.js", "Charity", "Editorial Design", "Storytelling"],
    liveUrl: "https://www.seedofsuccessfoundation.com/",
    githubUrl: "#", // Placeholder for now
    challenge:
      "Donors are asked to support a hospital thousands of miles away, so the site has to establish that the charity is legitimate and that the building work is real and progressing.",
    solution:
      "Put the charity registration number in the header, led with a photo of the construction site and a day counter, and organised the story, the work, and the ways to help into clear, separate pages.",
    results: [
      { value: "50-Bed", label: "HOSPITAL PROJECT" },
      { value: "6 Ways", label: "TO GET INVOLVED" },
      { value: "Pre-Launch", label: "CURRENT STATUS" },
    ],
    year: "2026",
    painPoints: [
      "Trust: supporters need to see that a charity is registered before they give.",
      "Distance: donors in England cannot visit the site to see progress for themselves.",
      "Participation: not everyone can donate, so other ways to help need to be just as visible.",
    ],
    architectureFeatures: [
      {
        title: "Construction Day Counter",
        description:
          "Shows the number of days since building began, giving returning visitors a visible sense of progress.",
      },
      {
        title: "Warm Editorial Design",
        description:
          "Serif headlines, an earthy palette, and arched photography that give the project dignity without a template feel.",
      },
      {
        title: "Clear Paths to Support",
        description:
          "Prayer, giving, fundraising, volunteering, sponsorship, and corporate partnership presented as distinct options.",
      },
    ],
    testimonial: {
      quote: "",
      author: "",
      authorTitle: "",
    },
    featured: true,
  },
];

