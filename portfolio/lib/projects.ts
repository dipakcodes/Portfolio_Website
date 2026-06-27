export interface Project {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  tech: string[];
  date: string;
  github?: string;
  featured: boolean;
  images: string[];
  role?: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    name: "FormFit",
    slug: "formfit",
    description:
      "Real-time posture coach in the browser. Uses your webcam + MediaPipe to detect body joints, score your form on squats and push-ups, count reps, and draw live correction cues on a skeleton overlay. The form accuracy % is tied to movement, 0% at rest, peaks at the bottom of a rep.",
    longDescription:
      "FormFit is a real-time posture correction tool that runs entirely in the browser. Using your webcam feed, it leverages MediaPipe's pose detection to track body joints and provide instant feedback on exercise form. The system scores your posture accuracy percentage in real-time, starting at 0% at rest and peaking at the bottom of a repetition. It supports squats and push-ups, counts reps automatically, and draws live correction cues on a skeleton overlay to guide you toward proper form.",
    tech: ["JavaScript", "MediaPipe", "HTML Canvas"],
    date: "Jun 2026",
    github: "https://github.com/dipakcodes/FormFit-Gym-Posture-Detection-Correction",
    featured: true,
    images: ["/projects/formfit/formfit-1.png", "/projects/formfit/formfit-2.png", "/projects/formfit/formfit-3.png", "/projects/formfit/formfit-4.png", "/projects/formfit/formfit-5.png", "/projects/formfit/formfit-6.png", "/projects/formfit/formfit-7.png", "/projects/formfit/formfit-8.png", "/projects/formfit/formfit-12.png"],
    role: "Solo Developer",
    highlights: [
      "Real-time pose detection using MediaPipe in the browser",
      "Dynamic form accuracy scoring tied to movement",
      "Live skeleton overlay with correction cues",
      "Automatic rep counting for squats and push-ups",
      "Zero-latency processing with client-side inference",
    ],
  },
  {
    name: "Restaurant Automation",
    slug: "restaurant-automation",
    description:
      "Built an entire restaurant system from scratch over five phases: menu management, table orders, kitchen queue, billing with PDF receipts, and sales reports. Started as a Flask learning project and grew into something with role-based access, a state machine for order flow, and one blueprint per feature.",
    longDescription:
      "A comprehensive restaurant management system built from the ground up over five development phases. The system handles everything from menu management and table ordering to kitchen queue coordination, billing with PDF receipt generation, and sales analytics. Built with Flask and SQLAlchemy, it features role-based access control, a finite state machine for order lifecycle management, and a modular blueprint architecture where each feature lives in its own isolated module.",
    tech: ["Python", "Flask", "SQLAlchemy", "SQLite", "Bootstrap"],
    date: "Jun 2026",
    github: "https://github.com/dipakcodes/Restaurant_Automation",
    featured: true,
    images: ["/projects/restaurant-automation/restaurant-3.png", "/projects/restaurant-automation/restaurant-12.png", "/projects/restaurant-automation/restaurant-1.png", "/projects/restaurant-automation/restaurant-2.png", "/projects/restaurant-automation/restaurant-4.png", "/projects/restaurant-automation/restaurant-5.png", "/projects/restaurant-automation/restaurant-6.png", "/projects/restaurant-automation/restaurant-7.png", "/projects/restaurant-automation/restaurant-8.png", "/projects/restaurant-automation/restaurant-9.png", "/projects/restaurant-automation/restaurant-10.png", "/projects/restaurant-automation/restaurant-11.png"],
    role: "Solo Developer",
    highlights: [
      "Five-phase development from MVP to full system",
      "Role-based access control for staff and managers",
      "State machine for order flow management",
      "PDF receipt generation and sales reporting",
      "Modular Flask blueprint architecture",
    ],
  },
  {
    name: "Video Captioning",
    slug: "video-captioning",
    description:
      "Bilingual video captioning system for Nepali cultural content. Used a CNN encoder + LSTM decoder to generate natural language descriptions of cultural video clips. A real low-resource language challenge, not enough labeled data, so the architecture had to be smart about it.",
    longDescription:
      "A bilingual video captioning system designed for Nepali cultural content. The architecture combines a CNN encoder for visual feature extraction with an LSTM decoder for natural language generation. Built to address the challenges of low-resource languages where labeled training data is scarce, the system employs smart data augmentation and transfer learning techniques to generate meaningful descriptions of cultural video clips.",
    tech: ["Python", "PyTorch", "CNN-LSTM", "NLP"],
    date: "2025",
    featured: true,
    images: ["/projects/video-captioning/video-captioning-1.png", "/projects/video-captioning/video-captioning-2.png"],
    role: "Research Developer",
    highlights: [
      "CNN encoder + LSTM decoder architecture",
      "Bilingual captioning for low-resource Nepali language",
      "Transfer learning to overcome data scarcity",
      "Cultural video content understanding",
      "End-to-end training pipeline in PyTorch",
    ],
  },
  {
    name: "Twitter Sentiment Analysis",
    slug: "twitter-sentiment",
    description:
      "Multi-class text classifier on tweets using TF-IDF and word embeddings. Preprocessed, extracted features, evaluated multiple ML classifiers, and visualized sentiment trends.",
    longDescription:
      "A multi-class sentiment classification system for tweets. The pipeline includes text preprocessing (tokenization, stopword removal, lemmatization), feature extraction using TF-IDF and word embeddings, and evaluation of multiple machine learning classifiers. The project includes comprehensive visualization of sentiment trends across different categories and time periods.",
    tech: ["Python", "NLP", "Jupyter"],
    date: "Jun 2024",
    github: "https://github.com/dipakcodes/Twitter_Sentiment_Analysis",
    featured: false,
    images: [],
    role: "Data Scientist",
    highlights: [
      "Multi-class sentiment classification",
      "TF-IDF and word embedding feature extraction",
      "Comparison of multiple ML classifiers",
      "Sentiment trend visualization",
    ],
  },
  {
    name: "Grahak",
    slug: "grahak",
    description:
      "Farmer-to-consumer marketplace with competitive bidding. My first full-stack app, product design, backend, and deployment.",
    longDescription:
      "Grahak is a farmer-to-consumer marketplace that enables direct selling with a competitive bidding system. As my first full-stack application, it covered the entire development lifecycle from product design and UI/UX to backend development and deployment. Farmers can list their products, and consumers can place bids, creating a dynamic pricing marketplace.",
    tech: ["Flutter", "Dart"],
    date: "Sep 2023",
    github: "https://github.com/dipakcodes/Grahak",
    featured: false,
    images: [],
    role: "Full-Stack Developer",
    highlights: [
      "Farmer-to-consumer direct marketplace",
      "Competitive bidding system",
      "Cross-platform mobile app with Flutter",
      "Full product design and deployment",
    ],
  },
  {
    name: "Spelling Checker",
    slug: "spelling-checker",
    description:
      "Desktop spelling checker with Tkinter GUI. One of my first Python projects.",
    longDescription:
      "A desktop spelling checker application with a graphical user interface built using Python's Tkinter library. Features include real-time spell checking, suggestions for misspelled words, and a clean interface for loading and editing text files. One of my earliest projects that introduced me to GUI development and string processing algorithms.",
    tech: ["Python", "Tkinter"],
    date: "Apr 2024",
    github: "https://github.com/dipakcodes/Spelling_checker",
    featured: false,
    images: [],
    role: "Developer",
    highlights: [
      "Tkinter-based graphical user interface",
      "Real-time spell checking",
      "Word suggestion system",
      "Text file loading and editing",
    ],
  },
  {
    name: "Student Management System",
    slug: "student-management",
    description:
      "CRUD system with MySQL backend. Early database work.",
    longDescription:
      "A student management system implementing full CRUD (Create, Read, Update, Delete) operations with a MySQL database backend. This early project provided hands-on experience with database design, SQL queries, and building data-driven applications with Python and C++.",
    tech: ["Python", "MySQL", "C++"],
    date: "Jun 2024",
    github: "https://github.com/dipakcodes/Student_Management_System",
    featured: false,
    images: [],
    role: "Developer",
    highlights: [
      "Full CRUD operations",
      "MySQL database integration",
      "Multi-language implementation (Python & C++)",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
