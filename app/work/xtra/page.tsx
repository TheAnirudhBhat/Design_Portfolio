import Link from "next/link";
import "../../v2.css";
import { XtraCaseStudyContent, getProject } from "@/components/v2/caseStudies";

export const metadata = {
  title: "Xtra — Case Study · Anirudh Bhat",
};

export default function XtraCaseStudy() {
  const accent = getProject("xtra")?.accent;
  return (
    <main style={accent ? ({ "--accent": accent } as React.CSSProperties) : undefined}>
      <XtraCaseStudyContent />
      <div className="v2-case">
        <Link href="/" className="v2-case-back v2-case-back--bottom">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
