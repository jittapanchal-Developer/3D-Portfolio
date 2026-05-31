/**
 * Minimal, elegant footer with dark navy background.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-name">Jatin.</div>
      <p className="footer-tagline">
        Lead Web & Mobile Developer · Flutter · React · Digital Marketing
      </p>

      <div className="footer-links">
        <a
          href="https://github.com"
          className="footer-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          ⌨
        </a>
        <a
          href="https://linkedin.com"
          className="footer-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          in
        </a>
        <a
          href="mailto:hello@jatin.dev"
          className="footer-link"
          aria-label="Email"
        >
          ✉
        </a>
      </div>

      <p className="footer-copyright">
        © {currentYear} Jatin. All rights reserved.
      </p>
    </footer>
  );
}
