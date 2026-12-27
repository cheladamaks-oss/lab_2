function Footer() {
  return (
    <footer id="contacts" className="bg-slate-900 text-slate-300 text-center p-6 rounded-b-2xl border-t-4 border-blue-600">
      <h2 className="text-lg font-semibold text-white mb-2">Контакти</h2>
      <p className="space-x-2">
        <span>Email:</span>
        <a href="mailto:max.cheliada@example.com" className="text-blue-400 hover:underline">
          max.cheliada@example.com
        </a>
        <span>| GitHub:</span>
        <a
          href="https://github.com/cheladamaks-oss"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          github.com/cheladamaks-oss
        </a>
      </p>
      <p className="mt-3 text-sm text-slate-500">© 2026 Челяда Максим Віталійович</p>
    </footer>
  );
}

export default Footer;