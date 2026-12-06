import { useState } from "react";
import { PROJECTS, type Project } from "./portfolio-data";
import { CaseStudyDialog } from "./CaseStudyDialog";
import { FolioShowcase } from "./FolioShowcase";

export function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="work" className="relative border-t border-white/5">
      <FolioShowcase projects={PROJECTS} onSelect={setSelected} />
      <CaseStudyDialog project={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </section>
  );
}
