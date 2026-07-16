export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Filippo Odorico — Sound Engineer &amp; Light Designer</p>
        <nav aria-label="Link footer">
          <a href="mailto:odorico.filippo@gmail.com">Email</a>
          <a href="https://www.instagram.com/filippo_odorico" target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
