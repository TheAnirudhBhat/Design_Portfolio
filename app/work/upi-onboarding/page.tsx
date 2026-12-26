import Link from "next/link";
import "../../v2.css";
import {
  UpiCaseStudyContent,
  getProject,
} from "@/components/v2/caseStudies";

export const metadata = {
  title: "UPI Onboarding — Case Study · Anirudh Bhat",
};

function UpiCaseStudy() {
  const accent = getProject("upi-onboarding")?.color ?? "var(--v2-accent)";
  return (
    <div className="v2-case-page" style={{ ["--v2-accent" as string]: accent }}>
      <div className="v2-case-topbar">
        <Link href="/" className="v2-case-back">
          ← Back to portfolio
        </Link>
        <span className="v2-case-eyebrow">Case study</span>
      </div>
      <UpiCaseStudyContent standalone />
    </div>
  );
}

export default UpiCaseStudy;
