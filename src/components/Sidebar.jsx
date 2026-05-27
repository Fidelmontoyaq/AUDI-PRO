export default function Sidebar() {
  return (
    <aside className="w-64 bg-mi-bg border-r border-mi-border p-4 hidden md:block">
      <nav>
        <ul className="space-y-2">
          <li className="text-mi-text hover:text-mi-accent cursor-pointer">Inicio</li>
          <li className="text-mi-text hover:text-mi-accent cursor-pointer">Proyectos</li>
          <li className="text-mi-text hover:text-mi-accent cursor-pointer">Contacto</li>
        </ul>
      </nav>
    </aside>
  );
}