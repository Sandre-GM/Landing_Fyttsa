export default function Costumers() {
  return (
    <div className="flex flex-col items-center gap-10 py-10 my-10">
      <h3 className="text-4xl  text-white max-w-2xl text-center">
        Pointer's real-time previews cut our debugging time in half and made
        coding collaboratively actually enjoyable.
      </h3>
      <div className="flex gap-4">
        <img src="/client.png" alt="client_1" className="rounded-full" />
        <div className="flex flex-col justify-center">
          <p className=" font-bold text-white">Guillermo Rauch</p>
          <span className="text-white">CEO, Vercel</span>
        </div>
      </div>
    </div>
  );
}
