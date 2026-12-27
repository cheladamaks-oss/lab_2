import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <Header />
        <main className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
          <About />
          <Education />
          <Skills />
          <Experience />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;