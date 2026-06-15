import Link from "next/link";
import "../v2.css";

const RESUME_PDF = "/Anirudh_Bhat_Resume_2026.pdf";

export const metadata = {
  title: "Resume · Anirudh Bhat",
  description: "Resume of Anirudh Bhat — Senior Product Designer.",
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <header className="resume-bar">
        <Link href="/" className="resume-link">← Back to home</Link>
        <div className="resume-actions">
          <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className="resume-link">
            Open in new tab ↗
          </a>
          <a href={RESUME_PDF} download className="resume-download">
            Download PDF
          </a>
        </div>
      </header>
      <div className="resume-viewer">
        <iframe src={`${RESUME_PDF}#view=FitH`} title="Anirudh Bhat — Resume" />
      </div>
    </main>
  );
}
