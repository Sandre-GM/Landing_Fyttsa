import { Link } from "react-router-dom";
import Stack from "../components/Stack";
import JuniorChallenge from "../components/JuniorChallenge";
import Bullets from "../components/Bullets";
import Quote from "../components/Quote";

export default function HightLight() {
  return (
    <main>
      <nav className="flex gap-10 items-center w-full p-6 bg-white">
        <Link
          to="/"
          className="bg-neutral-900 text-white py-2 px-4 rounded-full hover:bg-white/50 hover:text-neutral-900"
        >
          Volver
        </Link>
        <p className="text-2xl font-medium">Fyttsa Company</p>
      </nav>
      <section className="w-full bg-white text-gray-900">
        <section className="relative bg-neutral-900 text-white py-20 px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">POS/Landing</h1>
            <p className="text-lg md:text-xl mb-8">
              Retos y hightlights de las pruebas técnicas realizadas para Fyttsa
              Company.
            </p>
            <a
              href="https://fyttsa.netlify.app"
              target="_blank"
              className="bg-white text-black py-2 px-4 rounded-full hover:bg-white/50 hover:text-white"
            >
              Ver POS
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-16">
            <div className="w-full h-72 md:h-96 overflow-hidden rounded-xl shadow">
              <img
                src="/highlight.png"
                alt="hightlight"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-white">General</h2>
              <p className="text-white text-lg leading-relaxed">
                Desarrollé un sistema de Punto de Venta (POS) diseñado para
                ofrecer rapidez, claridad visual y una experiencia de usuario
                intuitiva. La aplicación integra búsqueda dinámica, gestión
                visual de productos, un carrito detallado y una interfaz
                moderna/old inspirada en sistemas POS profesionales. El objetivo
                principal fue demostrar dominio en organización del código,
                patrones de diseño y enfoque en la experiencia del usuario.
              </p>
            </div>
          </div>
        </section>
        <Stack />
        <JuniorChallenge />
        <Bullets />
        <Quote />
      </section>
    </main>
  );
}
