// src/components/Contact.jsx
import { Send, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-20 bg-white max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-12">
        <form className="space-y-4">
          <input type="text" placeholder="Nombre completo" className="w-full p-3 border rounded-lg" />
          <input type="text" placeholder="DNI o RUC" className="w-full p-3 border rounded-lg" />
          <input type="email" placeholder="Correo electrónico" className="w-full p-3 border rounded-lg" />
          <textarea placeholder="Mensaje" className="w-full p-3 border rounded-lg h-32"></textarea>
          <button className="w-full bg-audit-primary text-white py-3 rounded-lg flex items-center justify-center gap-2">
            <Send size={18}/> Enviar Solicitud
          </button>
        </form>

        <div className="space-y-6">
          <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden grayscale">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31221.7!2d-76.8!3d-11.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDU0JzAwLjAiUyA3NsKwNDgnMDAuMCJX!5e0!3m2!1ses!2spe!4v1600000000000" width="100%" height="100%" loading="lazy"></iframe>
          </div>
          <a href="https://wa.me/51999999999" className="flex items-center gap-3 text-green-600 font-bold">
            <Phone/> Chatea con nosotros por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}