// src/components/Header.jsx
export default function Header() {
  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-audit-primary tracking-tighter">AUDIT<span className="text-audit-accent">PRO</span></h1>
        <div className="space-x-6 text-sm font-medium text-gray-600">
          <a href="#servicios" className="hover:text-audit-accent">Servicios</a>
          <a href="#contacto" className="hover:text-audit-accent">Contacto</a>
        </div>
      </nav>
    </header>
  );
}