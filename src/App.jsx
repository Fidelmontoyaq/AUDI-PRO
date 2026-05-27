import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
    <div className="font-sans text-gray-900 bg-audit-bg">
      <Header />
      <Hero />
      <Services />
      <Contact />
      <footer className="text-center py-10 text-gray-500 text-sm">© 2026 AuditPro. Todos los derechos reservados.</footer>
    </div>
  );
}
export default App;