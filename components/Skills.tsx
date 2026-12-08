import SkillList from "./SkillList";
import { Appwrite } from "./ui/svgs/appwrite";
import { AwsLight } from "./ui/svgs/awsLight";
import { ClerkIconLight } from "./ui/svgs/clerkIconLight";
import { Cloudinary } from "./ui/svgs/cloudinary";
import { Docker } from "./ui/svgs/docker";
import { DrizzleOrmLight } from "./ui/svgs/drizzleOrmLight";
import { Expressjs } from "./ui/svgs/expressjs";
import { Gemini } from "./ui/svgs/gemini";
import { Git } from "./ui/svgs/git";
import { GithubLight } from "./ui/svgs/githubLight";
import { Java } from "./ui/svgs/java";
import { Javascript } from "./ui/svgs/javascript";
import { LangchainLogo } from "./ui/svgs/langchainLogo";
import { MongodbIconLight } from "./ui/svgs/mongodbIconLight";
import { Neon } from "./ui/svgs/neon";
import { NextjsIconDark } from "./ui/svgs/nextjsIconDark";
import { Nodejs } from "./ui/svgs/nodejs";
import { Postman } from "./ui/svgs/postman";
import { Python } from "./ui/svgs/python";
import { ReactLight } from "./ui/svgs/reactLight";
import { Reactquery } from "./ui/svgs/reactquery";
import { Redux } from "./ui/svgs/redux";
import { ShadcnUi } from "./ui/svgs/shadcnUi";
import { Supabase } from "./ui/svgs/supabase";
import { Tailwindcss } from "./ui/svgs/tailwindcss";
import { Typescript } from "./ui/svgs/typescript";
import { Vercel } from "./ui/svgs/vercel";

const skills = [
  { name: "TypeScript", category: "Language", Icon: Typescript },
  { name: "JavaScript", category: "Language", Icon: Javascript },
  { name: "Next.js", category: "Frontend", Icon: NextjsIconDark },
  { name: "React", category: "Frontend", Icon: ReactLight },
  { name: "Tailwind CSS", category: "Frontend", Icon: Tailwindcss },
  { name: "shadcn/ui", category: "Frontend", Icon: ShadcnUi },
  { name: "Node.js", category: "Backend", Icon: Nodejs },
  { name: "Express.js", category: "Backend", Icon: Expressjs },
  { name: "Drizzle ORM", category: "Backend", Icon: DrizzleOrmLight },
  { name: "Neon (PostgreSQL)", category: "Database", Icon: Neon },
  { name: "MongoDB", category: "Database", Icon: MongodbIconLight },
  { name: "Vercel AI SDK", category: "Generative AI", Icon: Vercel },
  { name: "LangChain.js", category: "Generative AI", Icon: LangchainLogo },
  { name: "Google Gemini API", category: "Generative AI", Icon: Gemini },
  { name: "Redux Toolkit", category: "Frontend", Icon: Redux },
  { name: "TanStack Query", category: "Tools", Icon: Reactquery },
  { name: "Mongoose", category: "Backend" },
  { name: "Supabase", category: "Backend", Icon: Supabase },
  { name: "Appwrite", category: "Backend", Icon: Appwrite },
  { name: "Pinecone", category: "Database" },
  { name: "Astra DB", category: "Database" },
  { name: "Git", category: "Tools", Icon: Git },
  { name: "GitHub", category: "Tools", Icon: GithubLight },
  { name: "Docker", category: "Tools", Icon: Docker },
  { name: "Vercel", category: "Tools", Icon: Vercel },
  { name: "AWS S3", category: "Tools", Icon: AwsLight },
  { name: "DigitalOcean", category: "Tools" },
  { name: "Cloudinary", category: "Tools", Icon: Cloudinary },
  { name: "Postman", category: "Tools", Icon: Postman },
  { name: "Clerk", category: "Tools", Icon: ClerkIconLight },
  { name: "Razorpay", category: "Tools" },
  { name: "Python", category: "Language", Icon: Python },
  { name: "SQL", category: "Language" },
  { name: "C", category: "Language" },
  { name: "C++", category: "Language" },
  { name: "Java", category: "Language", Icon: Java },
];

export default function Skills() {
  return (
    <SkillList
      skills={skills.map(({ name, category, Icon }) => ({
        name,
        category,
        icon: Icon && <Icon aria-hidden="true" />,
      }))}
    />
  );
}
