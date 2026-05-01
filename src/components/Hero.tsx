import Image from "next/image";

export default function Hero() {
  return (
    <section className="text-center py-20 px-6">
      <h1 className="text-4xl font-bold text-cyan-400 mb-4">
        Welcome to DarkEdge
      </h1>

      <p className="text-gray-400 max-w-xl mx-auto mb-8">
        A modern dark UI experience built with simplicity and elegance.
      </p>

      <Image
        src="/dark1.jpg"
        alt="Dark UI"
        width={600}
        height={350}
        className="mx-auto rounded-lg shadow-lg"
      />
    </section>
  );
}