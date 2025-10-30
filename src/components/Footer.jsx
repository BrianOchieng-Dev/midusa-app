import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Midusa Digital. All rights reserved.</p>
      <p className="tagline">Craft. Create. Connect.</p>
    </footer>
  );
}

export default Footer;
