export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 text-center bg-gray-950">
      <h2 className="text-4xl font-bold mb-8">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="p-6 bg-gray-800 rounded-xl">
          <h3 className="text-2xl font-semibold mb-3">Personal Portfolio Website</h3>
          <p className="text-gray-300">
            A fully responsive and animated portfolio website showcasing skills, projects,
            and achievements. Built using ReactJS, Tailwind CSS, and deployed on Vercel.
          </p>
        </div>
        <div className="p-6 bg-gray-800 rounded-xl">
          <h3 className="text-2xl font-semibold mb-3">Spotify Clone</h3>
          <p className="text-gray-300">
            A beginner-friendly streaming UI built using HTML, CSS & JavaScript
            featuring media playback controls and responsive layout.
          </p>
        </div>
      </div>
    </section>
  );
}
