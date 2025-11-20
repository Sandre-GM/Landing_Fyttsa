export default function Cards() {
  return (
    <div className="flex gap-5 p-4  my-10">
      <a href="https://www.microsip.com/" target="_blank">
        <div className="bg-gray-800/50  p-4 rounded-xl flex flex-col h-100 gap-4 justify-between hover:scale-105 transition-transform hover:shadow-lg hover:border-white hover:border-2">
          <h3 className="text-xl font-semibold text-white">Microsip</h3>
          <p className=" max-w-2xl text-white">
            Toma el control, realiza decisiones informadas y alcanza todas tus
            metas con un ERP hecho para tu empresa. Microsip: el secreto de los
            empresarios exitosos.
          </p>
          <div className="w-80 h-45 m-auto rounded-2xl overflow-clip">
            <img src="/microsip.png" alt="microsip" className="h-full w-full" />
          </div>
        </div>
      </a>
      <a href="https://blck-sheep.com/" target="_blank">
        <div className="bg-gray-800/50  p-4 rounded-xl flex flex-col h-100 gap-4 justify-between hover:scale-105 transition-transform hover:shadow-lg hover:border-white hover:border-2">
          <h3 className="text-xl font-semibold text-white">Black sheep</h3>
          <p className="max-w-2xl text-white">
            En black_sheep® decidimos poner nuestra experiencia como clientes en
            desarrollar soluciones tecnológicas accesibles y escalables que
            optimizan procesos y potencian el crecimiento empresarial.
          </p>
          <div className="w-80 h-45 m-auto rounded-2xl overflow-clip">
            <img src="/black.png" alt="black" className="h-full" />
          </div>
        </div>
      </a>
      <a href="https://www.microsip.com/" target="_blank">
        <div className="bg-gray-800/50  p-4 rounded-xl flex flex-col h-100 gap-4 justify-between hover:scale-105 transition-transform hover:shadow-lg hover:border-white hover:border-2">
          <h3 className="text-xl font-semibold text-white">Kladi software</h3>
          <p className="max-w-2xl text-white">
            Kladi es el software de punto de venta diseñado para minoristas
            ferreteros que te permite administrar tu negocio de forma sencilla y
            al mejor costo.
          </p>
          <div className="w-80 h-45 m-auto rounded-2xl overflow-clip">
            <img src="/kladi.png" alt="kladi" className="h-full" />
          </div>
        </div>
      </a>
    </div>
  );
}
