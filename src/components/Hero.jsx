// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="bg-audit-primary text-white py-24 px-6 text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6">Auditoría con Integridad</h1>
      <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
        Brindamos transparencia y seguridad financiera para que tu empresa tome decisiones basadas en datos reales.
      </p>
      <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80" 
           alt="Auditoría" className="rounded-2xl shadow-2xl mx-auto max-w-4xl w-full" />
    </section>
  );
}