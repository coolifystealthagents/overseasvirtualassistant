import { withPageSharing } from "../lib/page-metadata";
import { Header, Footer, CTA } from "../components";
import { researchPosts } from "../fleet-content";
const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const metadata = withPageSharing({
  title: "Research",
  description:
    "Research notes about Philippines-based staffing and operations.",
  alternates: { canonical: "/research" },
}, "/research");

export default function Research() {
  return (
    <>
      <Header />
      <main id="main-content" className="fleet-main"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/written-handoffs-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(32, 43, 47);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/written-handoffs-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">U.S. assistant hiring: 44.2% cite over 1 year to 2 years of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/overseas-office-routines-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(32, 43, 47);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/overseas-office-routines-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Overseas office routines: 57.9% of office assistants rate repetition extremely important</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/how-to-organize-remote-administrative-work-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(32, 43, 47);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/how-to-organize-remote-administrative-work-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">How to organize remote administrative work</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/hire-overseas-virtual-assistant\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(32, 43, 47);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/hire-overseas-virtual-assistant-768.webp\" srcset=\"/rs-data/hire-overseas-virtual-assistant-480.webp 480w, /rs-data/hire-overseas-virtual-assistant-768.webp 768w, /rs-data/hire-overseas-virtual-assistant.webp 1200w\" sizes=\"300px\" decoding=\"async\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Hiring overseas assistants: How much shared time is enough?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
        <section className="fleet-hero">
          <div className="container">
            <p className="eyebrow">Research library</p>
            <h1>Research for planning Philippines-based teams</h1>
            <p className="lead">
              Sourced notes about role design, operating controls, and staffing
              decisions for Philippines-based teams.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container fleet-card-grid">
            {researchPosts.map((p) => (
              <a
                className="fleet-card"
                href={`/research/${p.slug}`}
                key={p.slug}
              >
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <b>
                  Published <time dateTime={p.published}>{formatDate(p.published)}</time>
                </b>
              </a>
            ))}
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
