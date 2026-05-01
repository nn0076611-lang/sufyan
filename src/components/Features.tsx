export default function Features() {
  return (
    <section className="py-16 px-6 grid md:grid-cols-3 gap-6">
      <div className="bg-[#020617] p-6 rounded-xl border border-gray-800">
        <h3 className="text-lg font-semibold text-cyan-400 mb-2">
          Modern UI
        </h3>
        <p className="text-gray-400">
          Clean and minimal dark design.
        </p>
      </div>

      <div className="bg-[#020617] p-6 rounded-xl border border-gray-800">
        <h3 className="text-lg font-semibold text-cyan-400 mb-2">
          Responsive
        </h3>
        <p className="text-gray-400">
          Works perfectly on all devices.
        </p>
      </div>

      <div className="bg-[#020617] p-6 rounded-xl border border-gray-800">
        <h3 className="text-lg font-semibold text-cyan-400 mb-2">
          Fast
        </h3>
        <p className="text-gray-400">
          Optimized and lightweight.
        </p>
      </div>
    </section>
  );
}