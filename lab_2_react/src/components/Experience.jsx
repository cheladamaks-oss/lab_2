function Experience() {
  return (
    <section id="experience" className="bg-slate-50 border border-slate-200 border-l-4 border-l-blue-800 rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <h2 className="text-xl font-bold text-blue-900 mb-3">Досвід та навчальні проєкти</h2>
      <article className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Вебсторінка-резюме (HTML5, CSS3, React, Tailwind)
        </h3>
        <p className="text-sm italic text-slate-500 mb-1">Навчальний проєкт | 2026</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li>Реалізовано семантичну HTML5-структуру та стилізацію на чистому CSS.</li>
          <li>Виконано декомпозицію інтерфейсу та стилізацію на Tailwind CSS v4.</li>
        </ul>
      </article>
    </section>
  );
}

export default Experience;