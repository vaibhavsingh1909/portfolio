const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="nav">
      <nav className="nav-inner" aria-label="Main">
        <a href="#top" className="nav-name">Vaibhav Singh</a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
