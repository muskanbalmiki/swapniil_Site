export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="foot-name">Swapniil Tambe</p>
        <div className="foot">
          <span>© {new Date().getFullYear()} Swapniil Tambe Group</span>
          <nav>
            <a href="#about">About</a>
            <a href="#ventures">Ventures</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
