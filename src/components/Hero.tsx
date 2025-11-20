import Header from "./Header";
export default function Hero() {
  return (
    <section className="relative min-h-screen text-white">
      <div className="bg-grid-pattern h-full rounded-2xl flex flex-col items-center justify-center pb-80 z-0 pt-2">
        <Header />
        <div className="text-center flex flex-col gap-2 pt-25 items-center">
          <h1 className="text-5xl font-bold mb-4 text-wrap">
            Bienvenido a Fyttsa <br /> Company
          </h1>
          <p className="text-xl mb-8">
            Conecta con tu empresa y maximiza el potencial <br />
            con un sistema ERP a tu medida
          </p>
          <button className="bg-white text-sm text-black font-semibold py-3 px-6 rounded-full hover:bg-gray-200">
            Comienza ahora
          </button>
        </div>
      </div>
      <img
        src="/hero_image.png"
        alt="hero_image"
        className="absolute top-4/6 left-1/2 transform -translate-x-1/2 w-11/12 rounded-2xl z-10"
      />
    </section>
  );
}
