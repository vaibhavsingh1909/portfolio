export default function Footer({ home = false }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-simple">
          <span>© {year} Vaibhav Singh · Pune, India</span>
          {home ? <a href="#top">Back to top ↑</a> : <span className="footer-credit">Crafted in Claude Code</span>}
        </div>
      </div>
    </footer>
  );
}
