import { Briefcase, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Research & Development Intern",
    company: "Sonetel",
    dates: "Apr 2026 – Dec 2026",
    location: "Remote",
    tags: ["Python", "Java", "Node.js", "Pinpoint APM", "Microservices", "Oracle DB", "REST API", "Jenkins", "Git", "GitHub", "AI-Assisted Development"],
    bullets: [
      "Built a Python microservice to replace a legacy .NET payment retry service. Connected Oracle DB and REST APIs to schedule up to 19 payment attempts over 8 days.",
      "Wrote unit tests for payment success and failure, retries, fraud detection and notifications.",
      "Integrated Pinpoint APM across Python, Node.js and Java microservices to trace requests and monitor API latency, throughput and error rates.",
      "Migrated the authentication API from Java 8 to Java 17, resolving dependency and runtime compatibility issues.",
      "Fixed backend defects in call analysis and follow-up email sharing.",
    ],
  },
  {
    role: "Frontend Web Development Intern",
    company: "IBM SkillsBuild & CSRBOX",
    dates: "Jun 2025 – Aug 2025",
    location: "Remote",
    tags: ["React.js", "HTML5", "CSS3", "JavaScript", "Git"],
    bullets: [
      "Built reusable React.js components with JavaScript, HTML5 and CSS3 for responsive layouts across desktop, tablet and mobile devices.",
      "Fixed UI bugs and reviewed code changes using Git and GitHub.",
      "Refactored shared styles and layout rules to improve visual consistency across pages and screen sizes.",
      "Collaborated with mentors and peers via pull requests to iterate on existing features and apply code review feedback.",
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Experience</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Internships where I contributed to research, backend automation, and
          frontend product work.
        </p>

        <div className="space-y-8">
          {experiences.map((experience) => (
            <article
              key={`${experience.company}-${experience.role}`}
              className="gradient-border p-6 md:p-8 card-hover text-left"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{experience.role}</h3>
                    <p className="text-primary font-medium mt-1">
                      {experience.company}
                    </p>
                  </div>
                </div>

                <div className="md:text-right text-sm text-muted-foreground md:pl-4 md:ml-14">
                  <p>{experience.dates}</p>
                  <p className="flex items-center gap-1 md:justify-end mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {experience.location}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-muted-foreground mb-5 md:ml-16">
                {experience.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="text-primary mt-1.5 shrink-0">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 md:ml-16">
                {experience.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
