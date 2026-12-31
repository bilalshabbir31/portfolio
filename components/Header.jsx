import { useEffect, useState } from 'react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const useActiveSection = () => {
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = navLinks.filter(
        ({ href }) => document.querySelector(href).getBoundingClientRect().top <= window.innerHeight * 0.4,
      );
      setActive((atBottom ? navLinks.at(-1) : passed.at(-1))?.href ?? '');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return active;
};

const Header = () => {
  const active = useActiveSection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-base">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="font-display text-lg font-bold">
          Muhammad Bilal
        </a>

        <nav className="hidden gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className="relative py-2 font-medium text-soft transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-ink aria-[current]:text-ink aria-[current]:after:scale-x-100"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-3 px-3 py-3 font-medium md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" className="border-t border-line py-3 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className="container-page block py-3 text-lg aria-[current]:font-semibold aria-[current]:text-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
