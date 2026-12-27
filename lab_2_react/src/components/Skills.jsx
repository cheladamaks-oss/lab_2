function Skills() {
  return (
    <section id="skills" className="bg-slate-50 border border-slate-200 border-l-4 border-l-blue-800 rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <h2 className="text-xl font-bold text-blue-900 mb-3">Технічні навички</h2>
      <ul className="list-disc list-inside space-y-1.5 text-slate-700">
        <li>HTML5 (семантична розмітка), CSS3 (Flexbox, Grid, адаптивність)</li>
        <li>JavaScript (ES6+), React, Vite, Tailwind CSS</li>
        <li>Python, C#, SQL, Node.js (Express)</li>
        <li>Git, GitHub, робота з терміналом та VS Code</li>
      </ul>
    </section>
  );
}

export default Skills;