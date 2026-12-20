import { getPartners } from "@/lib/programs";

export function FounderStack() {
  const { disclosure, partners } = getPartners();
  return (
    <aside className="founder-stack" aria-labelledby="founder-stack-title">
      <div className="section-kicker">Founder Stack</div>
      <h2 id="founder-stack-title">Tools founders actually open</h2>
      <p className="muted">
        Banking, payroll, and storefront tools sit beside the directory. They are not ranked funding
        programs.
      </p>
      <ul className="partner-list">
        {partners.map((partner) => (
          <li key={partner.id}>
            <a href={partner.url} rel="noopener noreferrer sponsored" target="_blank">
              <strong>{partner.name}</strong>
              <span>{partner.blurb}</span>
              <em>{partner.cta}</em>
            </a>
          </li>
        ))}
      </ul>
      <p className="disclosure">{disclosure}</p>
    </aside>
  );
}
