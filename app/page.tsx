import Education from "@/components/Education";
import Introduction from "@/components/Introduction";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { contact, github, siteUrl } from "./data";

export default function Home() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    mainEntity: {
      "@type": "Person",
      name: "Akil Khatri",
      jobTitle: "Full-stack engineer",
      url: siteUrl,
      image: `${siteUrl}/PFP.png`,
      sameAs: contact
        .filter((link) =>
          ["GitHub", "LinkedIn", "X", "LeetCode"].includes(link.name),
        )
        .map((link) => link.url),
    },
  };
  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#introduction">
        Skip to portfolio
      </a>
      <header className="masthead">
        <a
          href="#introduction"
          className="monogram"
          aria-label="Akil Khatri, introduction"
        >
          AK
        </a>
        <nav aria-label="Portfolio sections">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>
      </header>
      <main>
        <Introduction />
        <Projects />
        <Skills />
        <Education />
      </main>
      <footer>
        <p>Designed and developed by Akil Khatri</p>
        <a href={`${github}/portfolio`}>Portfolio source</a>
      </footer>
    </div>
  );
}
