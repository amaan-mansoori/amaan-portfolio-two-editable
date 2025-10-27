export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-5xl font-bold mb-4">
          Hi, I'm <span className="text-blue-500">Amaan Mansoori</span>
        </h1>
        <p className="text-xl text-gray-300 mb-6">
          Aspiring Software Development Engineer (SDE)
        </p>
        <a
          href="#projects"
          className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-500"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
