import { education } from "@/app/data";
import PortfolioSection from "./PortfolioSection";

export default function Education() {
  return (
    <PortfolioSection id="education" title="Education">
      <div className="education-details">
        <div>
          <h3>{education.course}</h3>
          <p>{education.institute}</p>
        </div>
        <div>
          <p>{education.time}</p>
          <p>CGPA {education.cgpa}</p>
        </div>
      </div>
    </PortfolioSection>
  );
}
