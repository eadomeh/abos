const LINKS = [
  ["platform", "Product"],
  ["showcase", "Film"],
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
      </div>
    </footer>
  );
}
