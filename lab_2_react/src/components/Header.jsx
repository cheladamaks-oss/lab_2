function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-8 shadow-lg rounded-t-2xl text-center">
      <h1 className="text-4xl font-bold tracking-wide mb-2">
        Челяда Максим Віталійович
      </h1>
      <p className="text-lg text-blue-100 mb-3">
        Студент спеціальності «Кібербезпека» | Junior Developer
      </p>
      <span className="inline-block bg-white/15 text-sm px-4 py-1 rounded-full mb-5">
        НУ «Львівська політехніка» • Група КБ-22з
      </span>
      <nav>
        <ul className="flex flex-wrap justify-center gap-3">
          <li>
            <a href="#about" className="px-4 py-1.5 rounded-lg border border-white/30 hover:bg-white/20 transition">
              Про мене
            </a>
          </li>
          <li>
            <a href="#education" className="px-4 py-1.5 rounded-lg border border-white/30 hover:bg-white/20 transition">
              Освіта
            </a>
          </li>
          <li>
            <a href="#skills" className="px-4 py-1.5 rounded-lg border border-white/30 hover:bg-white/20 transition">
              Навички
            </a>
          </li>
          <li>
            <a href="#experience" className="px-4 py-1.5 rounded-lg border border-white/30 hover:bg-white/20 transition">
              Досвід
            </a>
          </li>
          <li>
            <a href="#contacts" className="px-4 py-1.5 rounded-lg border border-white/30 hover:bg-white/20 transition">
              Контакти
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;