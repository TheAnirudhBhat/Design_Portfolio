import Link from "next/link";
import "../../v2.css";
import { EpfoCaseStudyContent, getProject } from "@/components/v2/caseStudies";

export const metadata = {
  title: "EPFO — Case Study · Anirudh Bhat",
};

export default function EpfoCaseStudy() {
  const accent = getProject("epfo")?.accent;
  return (
    <main style={accent ? ({ "--accent": accent } as React.CSSProperties) : undefined}>
      <EpfoCaseStudyContent />
      <div className="v2-case">
        <Link href="/" className="v2-case-back v2-case-back--bottom">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
