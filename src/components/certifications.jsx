import { Award, ExternalLink } from "lucide-react";
import { Section } from "./Section";

const certifications = [
  {
    title: "Data Base Management System",
    issuer: "NPTEL — IIT Kharagpur",
    year: "2026",
    link: "https://drive.google.com/file/d/1ka1WEOddjwYG6dL_4a5Ot_VIlN1SMjSr/view",
  },
  {
    title: "AWS: Growth & Operation Certificate",
    issuer: "SparkIIT (powered by Wipro DICE ID)",
    year: "2026",
    link: "https://drive.google.com/file/d/1rbWQ2Y6ADLXXe7h8SpH3oCnhh2eXKttz/view",
  },
  {
    title: "C++ Certificate",
    issuer: "Spoken Tutorial",
    year: "",
    link: "https://drive.google.com/file/d/1Yd9w5vq-HfFRGVIu_KS2v0g2CFlgKJpj/view",
  },
  {
    title: "Python Certificate",
    issuer: "Spoken Tutorial",
    year: "",
    link: "https://drive.google.com/file/d/1NUAGaDVv3C5XKkl6n5yYLsGbbI6AN7Hr/view",
  },
  {
    title: "Java Certificate",
    issuer: "Spoken Tutorial",
    year: "",
    link: "https://drive.google.com/file/d/1HayYNOfher8QV16KIO2IhJO_Wi8KtnfM/view",
  },
  {
    title: "National Financial Literacy Quiz Certificate",
    issuer: "NISM",
    year: "",
    link: "https://drive.google.com/file/d/1JVJLeADV-xxbWilag0q6vM9hEJeglyBe/view",
  },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Courses & achievements"
    >
      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="glass rounded-2xl p-6 hover-lift flex items-start justify-between gap-4"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary text-primary-foreground grid place-items-center shrink-0">
                <Award size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  {cert.title}
                </h3>

                <p className="text-sm text-muted-foreground mt-1">
                  {cert.issuer}
                </p>

                {cert.year ? (
                  <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {cert.year}
                  </span>
                ) : null}
              </div>
            </div>

            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink size={20} />
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}