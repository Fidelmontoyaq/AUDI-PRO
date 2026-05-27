// src/components/Services.jsx
export default function Services() {
  const list = ["Auditoría Financiera", "Control de Gestión", "Cumplimiento Tributario"];
  return (
    <section id="servicios" className="py-20 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
      {list.map((s, i) => (
        <div key={i} className="p-8 bg-gray-50 rounded-xl border border-gray-100 hover:border-audit-accent transition">
          <h3 className="text-xl font-bold text-audit-primary mb-2">{s}</h3>
          <p className="text-gray-600 text-sm">Análisis exhaustivo para proteger tus activos y asegurar tu crecimiento.</p>
        </div>
      ))}
    </section>
  );
}