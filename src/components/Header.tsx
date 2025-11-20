export default function Header() {
  return (
    <header className="flex justify-between items-center w-full p-6">
      <nav className="flex gap-6">
        <a
          href="#"
          className="font-semibold text-sm text-gray-100 hover:text-white hover:text-lg"
        >
          Pointer
        </a>
        <a
          href="#"
          className="font-semibold text-sm text-gray-100 hover:text-white hover:text-lg"
        >
          Features
        </a>
        <a
          href="#"
          className="font-semibold text-sm text-gray-100 hover:text-white hover:text-lg"
        >
          Pricing
        </a>
        <a
          href="#"
          className="font-semibold text-sm text-gray-100 hover:text-white hover:text-lg"
        >
          Testimonials
        </a>
      </nav>
      <button className=" bg-white rounded-full text-black py-2 px-4 text-sm  hover:bg-gray-200">
        Comienza
      </button>
    </header>
  );
}
