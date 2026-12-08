export const siteUrl = "https://akilkhatri.me";
export const github = "https://github.com/akilkhatri104";
export const resumeLink =
  "https://docs.google.com/document/d/11PICqkHzOi2qBUgppsHzy-E9DbtWdbAmzD4Cdx0Q7XE/export?format=pdf";

export const contact = [
  { name: "Email", url: "mailto:akilkhatri.work@gmail.com" },
  { name: "GitHub", url: github },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/akil-khatri-70a445319",
  },
  { name: "X", url: "https://x.com/AkilKhatri61892" },
  { name: "WhatsApp", url: "https://wa.me/919662822709?text=Hi" },
  { name: "Fiverr", url: "https://www.fiverr.com/s/38QYmlL" },
  { name: "LeetCode", url: "https://leetcode.com/u/akilkhatri/" },
] as const;

export const contactRedirects = [
  ...contact,
  { name: "Insta", url: "https://www.instagram.com/akilthekhatri/" },
  { name: "Twitter", url: "https://x.com/AkilKhatri61892" },
  { name: "Call", url: "tel:9662822709" },
];

export const projects = [
  {
    title: "ChatPDF",
    repo: "chatpdf-saas",
    description:
      "Upload a PDF and ask questions about it. ChatPDF finds relevant passages with vector search and streams an answer in the chat.",
    techStack: [
      "Next.js",
      "TypeScript",
      "LangChain",
      "Pinecone",
      "Neon",
      "Drizzle ORM",
      "Cloudinary",
      "Clerk",
      "Razorpay",
    ],
    live: "https://chatpdf-saas.akilkhatri.me",
  },
  {
    title: "VideoTube",
    repo: "videotube-javascript-backend",
    description:
      "A video-sharing API for publishing videos, following channels, and managing playlists. It handles authentication, media uploads, comments, and watch history.",
    techStack: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Multer",
    ],
  },
  {
    title: "AI Notes",
    repo: "ai-note-taking-app",
    description:
      "A rich-text notebook with AI summaries. Writers can search across their notes with Fuse.js and keep their work in a private Supabase account.",
    techStack: ["Next.js", "Supabase", "Prisma", "Fuse.js"],
  },
  {
    title: "React Blog",
    repo: "reactblog",
    description:
      "A blogging app where authors can sign in, write and edit rich-text posts with TinyMCE, and publish through Appwrite.",
    techStack: ["React", "Appwrite", "TinyMCE", "Tailwind CSS"],
    live: "https://reactblog-six.vercel.app",
  },
  {
    title: "WWE GPT",
    repo: "nextjs-rag-wwegpt",
    description:
      "A wrestling Q&A chatbot. It retrieves material from a collection of WWE articles in Astra DB and uses Gemini to answer fans’ questions.",
    techStack: ["Next.js", "Google Gemini", "Astra DB"],
    live: "https://wwegpt.vercel.app",
  },
  {
    title: "Ecommerce Chat Helper",
    repo: "ecommerce-chat-helper",
    description:
      "A conversational shopping assistant that helps customers explore a product catalog and narrow their choices by category or budget.",
    techStack: ["React", "TypeScript", "Express", "LangGraph", "MongoDB"],
    live: "https://ecommerce-chat-helper.vercel.app",
  },
];

export const education = {
  course: "B.Tech in Artificial Intelligence",
  institute: "Parul University, Vadodara",
  time: "September 2023 – present",
  cgpa: "8.27",
};
