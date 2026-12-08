import Image from "next/image";
import { ArrowDownToLine, Mail, MapPin } from "lucide-react";
import { contact, resumeLink } from "@/app/data";
import { GithubLight } from "./ui/svgs/githubLight";
import { Linkedin } from "./ui/svgs/linkedin";
import { WhatsappIcon } from "./ui/svgs/whatsappIcon";
import { X } from "./ui/svgs/x";

const contactIcons = {
  Email: Mail,
  GitHub: GithubLight,
  LinkedIn: Linkedin,
  X,
  WhatsApp: WhatsappIcon,
  Fiverr: null,
  LeetCode: null,
};

export default function Introduction() {
  return (
    <section className="panel intro" id="introduction" aria-labelledby="name">
      <div className="bio">
        <p className="role">Full-stack engineer</p>
        <h1 id="name">Akil Khatri</h1>
        <p className="location">
          <MapPin size={15} aria-hidden="true" /> India
        </p>
        <p className="summary">
          I build web applications with React, Next.js, and Node.js. My work
          ranges from video-sharing APIs to AI tools that help people search
          documents and take notes.
        </p>
        <a className="resume-link" href={resumeLink}>
          <ArrowDownToLine size={16} aria-hidden="true" /> Download résumé
        </a>
      </div>
      <Image
        src="/PFP.png"
        width={613}
        height={613}
        sizes="(max-width: 639px) 96px, 200px"
        className="portrait"
        preload
        alt="Akil Khatri"
      />
      <ul className="contacts" aria-label="Contact and profiles">
        {contact.map(({ name, url }) => {
          const Icon = contactIcons[name];
          return (
            <li key={name}>
              <a href={url}>
                {Icon && <Icon aria-hidden="true" />}
                <span>{name}</span>
                <span className="print-only">
                  {" "}
                  ({url.replace(/^(https?:\/\/|mailto:)/, "")})
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
