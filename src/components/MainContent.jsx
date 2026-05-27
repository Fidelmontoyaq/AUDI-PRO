import Contact from './Contact';

export default function MainContent() {
  return (
    <main className="flex-1 p-4 md:p-8 bg-mi-bg">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-mi-text-h">Bienvenidos a nuestro centro</h2>
        <p className="text-mi-text mb-10">Información sobre nuestros servicios profesionales en Chosica.</p>
        
        <Contact />
      </div>
    </main>
  );
}