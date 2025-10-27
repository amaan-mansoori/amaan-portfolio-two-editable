export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 text-center bg-black">
      <h2 className="text-4xl font-bold mb-6">Contact</h2>
      <p className="text-lg text-gray-300 mb-4">Feel free to reach out!</p>
      <div className="flex gap-6 justify-center">
        <a href="mailto:mansoori280904@gmail.com" className="text-blue-400 hover:underline">
          Email
        </a>
        <a href="https://github.com/amaan-mansoori" className="text-blue-400 hover:underline">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/amaan-mansoori-01b451285/" className="text-blue-400 hover:underline">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
