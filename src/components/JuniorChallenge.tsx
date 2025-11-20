export default function JuniorChallenge() {
  return (
    <section className="w-full container mx-auto rounded-2xl py-20 px-6 md:px-12 lg:px-20 bg-neutral-900">
      <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-lg mb-10">
        <img
          src="/Landing.png"
          alt="Landing"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold text-white">
          Enfoque en el Aprendizaje y la Mejora Continua
        </h2>

        <p className="text-lg text-white leading-relaxed">
          Como desarrollador junior, este proyecto representa una oportunidad
          para poner en práctica conceptos clave como maquetación, manejo del
          estado global, diseño UI profesional, clean architecture y trabajo con
          TypeScript. Mi intención fue demostrar no solo habilidades técnicas,
          sino también criterio visual, orden y capacidad para construir
          interfaces completas desde cero.
        </p>
      </div>
    </section>
  );
}
