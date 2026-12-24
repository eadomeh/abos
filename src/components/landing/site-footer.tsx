const LINKS = [
  ["platform", "Product"],
  ["journey", "Journey"],
  ["system", "How it works"],
  ["context", "Context"],
  ["faq", "Questions"],
  ["get-started", "Get started"],
] as const;

export function SiteFooter() {
  return (
    <footer className="mkt-footer">
      <div className="mkt-footer-inner">
        <p>ABOS · African Business OS</p>
        <nav aria-label="Footer">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <p>Privacy policy, terms and a public contact address are not published on this page.</p>
      </div>
    </footer>
  );
}
