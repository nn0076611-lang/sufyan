export default function Contact() {
  return (
    <div className="max-w-md mx-auto p-10">
      <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
        Contact Us
      </h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          className="bg-[#020617] border border-gray-700 p-2 rounded text-white"
        />

        <input
          type="email"
          placeholder="Email"
          className="bg-[#020617] border border-gray-700 p-2 rounded text-white"
        />

        <textarea
          placeholder="Message"
          className="bg-[#020617] border border-gray-700 p-2 rounded text-white"
        />

        <button className="bg-cyan-500 hover:bg-cyan-600 text-black p-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}