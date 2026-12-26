import Link from "next/link";
import "../../v2.css";
import { UpiCaseStudyContent, getProject } from "@/components/v2/caseStudies";

export const metadata = {
  title: "UPI Onboarding — Case Study · Anirudh Bhat",
};

export default function UpiCaseStudy() {
  const accent = getProject("upi-onboarding")?.accent;
  return (
    <main style={accent ? ({ "--accent": accent } as React.CSSProperties) : undefined}>
      <UpiCaseStudyContent />
      <div className="v2-case">
        <Link href="/" className="v2-case-back v2-case-back--bottom">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
