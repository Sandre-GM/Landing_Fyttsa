import { Link } from "react-router-dom";

export default function Cards() {
  return (
    <div className="flex gap-5 p-4  my-10">
      <Link to="/hightlight">
        <div className="bg-gray-800/50  p-4 rounded-xl flex flex-col h-100 gap-4 justify-between hover:scale-105 transition-transform hover:shadow-lg hover:border-white hover:border-2">
          <h3 className="text-xl font-semibold text-white">HightLight</h3>
          <p className=" max-w-2xl text-white">
            Aqui te cuento sobre los puntos clave de estas 2 Prubeas técnicas
            que tuve la oportunidad de realizar.
          </p>
          <div className="w-80 h-45 m-auto rounded-2xl overflow-clip">
            <img
              src="/card_page.png"
              alt="microsip"
              className="h-full w-full"
            />
          </div>
        </div>
      </Link>
      <Link to="/hightlight">
        <div className="bg-gray-800/50  p-4 rounded-xl flex flex-col h-100 gap-4 justify-between hover:scale-105 transition-transform hover:shadow-lg hover:border-white hover:border-2">
          <h3 className="text-xl font-semibold text-white">HightLight</h3>
          <p className=" max-w-2xl text-white">
            Aqui te cuento sobre los puntos clave de estas 2 Prubeas técnicas
            que tuve la oportunidad de realizar.
          </p>
          <div className="w-80 h-45 m-auto rounded-2xl overflow-clip">
            <img
              src="/card_page.png"
              alt="microsip"
              className="h-full w-full"
            />
          </div>
        </div>
      </Link>
      <Link to="/hightlight">
        <div className="bg-gray-800/50  p-4 rounded-xl flex flex-col h-100 gap-4 justify-between hover:scale-105 transition-transform hover:shadow-lg hover:border-white hover:border-2">
          <h3 className="text-xl font-semibold text-white">HightLight</h3>
          <p className=" max-w-2xl text-white">
            Aqui te cuento sobre los puntos clave de estas 2 Prubeas técnicas
            que tuve la oportunidad de realizar.
          </p>
          <div className="w-80 h-45 m-auto rounded-2xl overflow-clip">
            <img
              src="/card_page.png"
              alt="microsip"
              className="h-full w-full"
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
