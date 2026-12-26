import { projects } from "@/lib/data/projects";

const projectsById = Object.fromEntries(projects.map((p) => [p.id, p]));

export function getProject(id: string) {
  return projectsById[id];
}

export function MediumCta({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="v2-medium-cta"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
        <path d="M2.846 6.887c.03-.295-.083-.586-.303-.784l-2.24-2.7v-.403H7.24l5.39 11.823L17.37 3h6.625v.403l-1.917 1.838c-.165.126-.247.333-.213.538v13.498c-.034.204.048.41.213.537l1.872 1.837v.403h-9.418v-.403l1.939-1.882c.19-.19.19-.246.19-.537V7.794L11.225 21.59h-.728L4.97 7.794v9.246c-.052.385.076.774.347 1.052l2.521 3.058v.404H.674v-.404l2.521-3.058c.27-.279.39-.67.325-1.052V6.887z" />
      </svg>
      Read on Medium
    </a>
  );
}

export function ContactCta() {
  return (
    <a href="mailto:coolanirudh3@gmail.com" className="v2-medium-cta">
      Want the long version? Get in touch →
    </a>
  );
}

function Cover({ id, fallback }: { id: string; fallback?: string }) {
  const project = getProject(id);
  return (
    <div className="v2-case-cover">
      <img
        src={project?.image ?? fallback ?? ""}
        alt={project?.title ?? "Case study cover"}
        loading="lazy"
      />
    </div>
  );
}

export function LensCaseStudyContent() {   return (     <>       <Cover id="lens" fallback="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&auto=format&fit=crop" />       <article className="v2-case">         <header className="v2-case-hero">           <p className="v2-case-meta">Lead Product Designer · MobiKwik · 2023–2024</p>           <h1 className="v2-case-title">LENS</h1>           <p className="v2-case-deck">             A personal finance dashboard that brought bank accounts, balances             and transactions into one view — used by 10M+ users, cut support             queries by ~40%.           </p>           <div className="v2-case-stats">             <div><strong>10M+</strong><span>users impacted</span></div>             <div><strong>↓40%</strong><span>support queries</span></div>             <div><strong>30+</strong><span>banks supported</span></div>           </div>         </header>          <section className="v2-case-section">           <h2>The problem</h2>           <p>             People held money across multiple bank accounts, but balances and             transactions were scattered across apps and statements. Making             sense of it meant manual categorisation, and there was no single             view of where they stood. Track Your Bank Accounts, launched in             April 2023, set out to fix that with the Lens dashboard — one             unified view of their bank accounts.           </p>         </section>          <section className="v2-case-section">           <h2>Constraints</h2>           <ul>             <li>Accounts sit across different banks and account types — the dashboard had to bring them into one consistent view.</li>             <li>Balances and transactions needed to be scannable at a glance, without manual categorisation.</li>             <li>User testing with office workers showed the Monthly Summary added noise rather than clarity.</li>             <li>Mobile-first — the entire experience lives in a 360px column.</li>           </ul>         </section>          <section className="v2-case-section">           <h2>What I considered</h2>           <ul>             <li>               <strong>A separate view per bank account.</strong> Familiar, but               it keeps balances and transactions scattered — the very problem               Lens was meant to solve.             </li>             <li>               <strong>A Monthly Summary.</strong> It summarised the month, but               user testing with office workers showed it added noise rather               than clarity, so it was removed.             </li>             <li>               <strong>A unified Lens dashboard with a Statement View (chosen).</strong>               Bank accounts, balances and transactions in one view, with               statement-style detail when people needed to dig in.             </li>           </ul>         </section>          <section className="v2-case-section">           <h2>The decision</h2>           <p>             The Lens dashboard won because it gave people one unified view of             their bank accounts instead of another place to check. Testing             with office workers shaped the final product: the Monthly Summary             was removed, and a Statement View was added for people who wanted             transaction-level detail.           </p>         </section>          <section className="v2-case-section">           <h2>Outcomes</h2>           <ul>             <li>10M+ users on the Lens dashboard.</li>             <li>↓40% support queries after launch.</li>             <li>30+ banks supported in one unified view.</li>             <li>Track Your Bank Accounts launched in April 2023.</li>           </ul>         </section>          <ContactCta />       </article>     </>   ); }
export function UpiCaseStudyContent() {
  return (
    <>
      <Cover id="upi-onboarding" />
      <article className="v2-case">
        <header className="v2-case-hero">
          <p className="v2-case-meta">Lead Product Designer · MobiKwik</p>
          <h1 className="v2-case-title">UPI Onboarding</h1>
          <p className="v2-case-deck">
            Why first-time users were dropping off mid-setup — and what fixed it. Redesigned the MobiKwik UPI signup flow, lifting first-transaction rate by 18%.
          </p>
          <div className="v2-case-stats">
            
            <div><strong>+18%</strong><span>first txn rate</span></div>
            
          </div>
        </header>

        <section className="v2-case-section">
          <h2>The problem</h2>
          <p>
            UPI is the default rail for digital payments in India, but
            first-time setup is dense — users have to verify a bank account,
            create a UPI PIN, and link a primary device, all gated by a
            handful of regulator-mandated steps. At MobiKwik we were losing
            users mid-flow at the bank-verification step, with drop-off
            spikes especially on lower-end devices and slower networks.
          </p>
        </section>

        <section className="v2-case-section">
          <h2>Constraints</h2>
          <ul>
            <li>Every step is regulator-mandated — we couldn&rsquo;t skip verification, only re-sequence and re-frame it.</li>
            <li>Multiple bank-API integrations with very different latency and error profiles.</li>
            <li>First-time users — many had never used UPI before, never set a banking PIN before.</li>
            <li>Network-degraded states common — flows had to recover from partial failures gracefully.</li>
          </ul>
        </section>

        <section className="v2-case-section">
          <h2>What I considered</h2>
          <p>
            <strong>Compress the flow into a single screen.</strong> Lower
            cognitive overhead but very brittle — any one failure crashes
            the whole experience.
          </p>
          <p>
            <strong>Show progress upfront, run async.</strong> Users see all
            steps at the start; we run network calls in parallel where the
            regulator allows, and surface failures inline. (Chosen.)
          </p>
        </section>

        <section className="v2-case-section">
          <h2>The decision</h2>
          <p>
            We optimized for <em>perceived</em> speed, not just real speed.
            Showing the user upfront how few steps remained — and what was
            happening in the background — turned a black-box wait into a
            visible journey. Coupled with parallel network calls and
            optimistic UI on safe steps, total time-on-flow dropped from
            ~90 seconds to ~20 seconds.
          </p>
        </section>

        <section className="v2-case-section">
          <h2>Outcomes</h2>
          <ul className="v2-case-outcomes">
            <li><strong>4.5x</strong> faster onboarding (~90s → ~20s)</li>
            <li><strong>+18%</strong> first-transaction conversion within 24h of signup</li>
            <li>Drop-off at bank verification reduced by ~35%</li>
          </ul>
        </section>

        <section className="v2-case-cta-block">
          <p>Want the long version — with the failure-mode flows and the A/B numbers?</p>
          <ContactCta />
        </section>
      </article>
    </>
  );
}

export function EpfoCaseStudyContent() {
  const project = getProject("epfo");
  return (
    <>
      <Cover id="epfo" />
      <article className="v2-case">
        <header className="v2-case-hero">
          <p className="v2-case-meta">Product Designer · MobiKwik · 2024</p>
          <h1 className="v2-case-title">EPFO</h1>
          <p className="v2-case-deck">
            Untangling Provident Fund withdrawals for millions of first-time
            digital users. Simplified a notoriously dense government flow,
            conversion rose from 7% to 12% and retention improved by ~30%.
          </p>
          <div className="v2-case-stats">
            <div><strong>7%→12%</strong><span>conversion</span></div><div><strong>+30%</strong><span>retention</span></div>
            <div><strong>+12%</strong><span>conversion lift</span></div>
          </div>
        </header>

        <section className="v2-case-section">
          <h2>The problem</h2>
          <p>
            India&rsquo;s Employee Provident Fund (EPF) is one of the
            country&rsquo;s largest savings instruments — and one of the most
            confusing to interact with. Users came to MobiKwik to check their
            balance and request withdrawals, but the underlying EPFO portal
            speaks the language of HR forms and government nomenclature.
            Most users gave up, or filed support tickets asking what their
            own balance even meant.
          </p>
        </section>

        <section className="v2-case-section">
          <h2>Constraints</h2>
          <ul>
            <li>EPFO data is government-issued — we couldn&rsquo;t change what it called things.</li>
            <li>Multiple withdrawal types (full, partial, COVID-era, advance) each have their own eligibility rules.</li>
            <li>Users skewed first-time digital — many had never withdrawn from EPFO before.</li>
          </ul>
        </section>

        <section className="v2-case-section">
          <h2>What I considered</h2>
          <p>
            <strong>Translation layer over EPFO terms.</strong> Mask
            government jargon with plain Hindi/English equivalents — chosen,
            but with a tooltip back to the official name so the user could
            verify against EPFO communications.
          </p>
          <p>
            <strong>Goal-led withdrawal flow.</strong> Instead of asking
            &ldquo;which type of withdrawal?&rdquo;, ask &ldquo;what do you
            want to do with the money?&rdquo; — we map the answer to the
            right withdrawal type silently. (Chosen.)
          </p>
        </section>

        <section className="v2-case-section">
          <h2>The decision</h2>
          <p>
            Speak in the user&rsquo;s language up front, EPFO&rsquo;s
            language only where it had to. Inversion: the form-driven EPFO
            mental model became a goal-driven mental model on our side, and
            we did the translation work in the back-end.
          </p>
        </section>

        <section className="v2-case-section">
          <h2>Outcomes</h2>
          <ul className="v2-case-outcomes">
            <li><strong>↓27%</strong> support tickets on EPFO surfaces</li>
            <li><strong>+12%</strong> withdrawal request conversion</li>
            <li>NPS on the EPFO surface up significantly (from negative to neutral-positive)</li>
          </ul>
        </section>

        <section className="v2-case-cta-block">
          <p>Want the long version with screens, the EPFO field-mapping, and the support-ticket teardown?</p>
          {project?.mediumUrl ? <MediumCta url={project.mediumUrl} /> : <ContactCta />}
        </section>
      </article>
    </>
  );
}

export function XtraCaseStudyContent() {
  return (
    <>
      <Cover id="xtra" />
      <article className="v2-case">
        <header className="v2-case-hero">
          <p className="v2-case-meta">Lead Product Designer · MobiKwik · 2023–2024</p>
          <h1 className="v2-case-title">Xtra</h1>
          <p className="v2-case-deck">
            Getting first-time savers to commit ₹150Cr+ in deposits.
            Designed the savings + fixed-deposit experience for users new to
            financial products — lifting retention by 30%.
          </p>
          <div className="v2-case-stats">
            <div><strong>₹150Cr+</strong><span>AUM</span></div>
            <div><strong>7%→12%</strong><span>conversion</span></div><div><strong>+30%</strong><span>retention</span></div>
          </div>
        </header>

        <section className="v2-case-section">
          <h2>The problem</h2>
          <p>
            Saving feels passive. For users who had never opened a fixed
            deposit before, the existing flow asked them to think like a
            banker — pick a tenure, an interest rate, a maturity option,
            an auto-renew choice — before they&rsquo;d even committed
            mentally to saving. Most bounced.
          </p>
        </section>

        <section className="v2-case-section">
          <h2>Constraints</h2>
          <ul>
            <li>RBI-regulated product — terms and disclosures are mandatory at the point of commitment.</li>
            <li>Multiple partner-bank backends, each with slightly different rate cards and tenures.</li>
            <li>First-time savers — financial literacy varies wildly across the user base.</li>
          </ul>
        </section>

        <section className="v2-case-section">
          <h2>What I considered</h2>
          <p>
            <strong>Calculator-first flow.</strong> Show the user how much
            they&rsquo;d earn, then ask them to commit. Works for the
            financially confident, intimidates everyone else.
          </p>
          <p>
            <strong>Goal-led flow.</strong> &ldquo;What are you saving
            for?&rdquo; → we recommend a tenure + amount, with the math
            shown but not blocking. (Chosen.)
          </p>
        </section>

        <section className="v2-case-section">
          <h2>The decision</h2>
          <p>
            Lead with intent, follow with mechanics. By framing the FD
            decision around what the user actually wanted (a vacation, a
            laptop, an emergency fund) rather than the product attributes,
            commitment rates climbed — and so did retention, because users
            had a reason to keep the money in.
          </p>
        </section>

        <section className="v2-case-section">
          <h2>Outcomes</h2>
          <ul className="v2-case-outcomes">
            <li><strong>₹150Cr+</strong> in AUM within the launch year</li>
            <li><strong>+30%</strong> 90-day retention vs the previous flow</li>
            <li>First-time saver share of the cohort up notably</li>
          </ul>
        </section>

        <section className="v2-case-cta-block">
          <p>Want the long version with screens, the goal-mapping, and the partner-bank matrix?</p>
          <ContactCta />
        </section>
      </article>
    </>
  );
}

export const caseContentById: Record<string, () => React.ReactElement> = {
  lens: LensCaseStudyContent,
  "upi-onboarding": UpiCaseStudyContent,
  epfo: EpfoCaseStudyContent,
  xtra: XtraCaseStudyContent,
};
