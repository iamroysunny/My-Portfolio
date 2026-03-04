function App() {
  return (
    <div className="bg-black text-white scroll-smooth">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed w-full bg-black border-b border-gray-800 flex justify-between items-center px-8 py-6 z-50">
        <h1 className="text-2xl font-bold text-cyan-400">Sunny Roy</h1>
        <ul className="flex gap-8 text-lg">
          <li><a href="#home" className="hover:text-cyan-400">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400">About</a></li>
          <li><a href="#projects" className="hover:text-cyan-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
        </ul>
      </nav>

      {/* ================= HERO ================= */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
          Hi, I'm <span className="text-cyan-400">Sunny Roy</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
          Full Stack Software Developer 💻  
          Specialized in building scalable MERN stack applications 
          with real-time features and modern UI.
        </p>

        <a href="#projects">
          <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl text-lg font-semibold transition duration-300">
            View Projects
          </button>
        </a>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-20 px-8 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-6 text-cyan-400">About Me</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          I am a passionate Full Stack Developer experienced in building 
          high-performance web applications using React, Node.js, Express and MongoDB.
          I enjoy solving real-world problems and creating responsive,
          scalable and user-friendly digital experiences.
        </p>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-20 px-8 text-center">
        <h2 className="text-4xl font-bold mb-12 text-cyan-400">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Chat App */}
          <div className="bg-gray-900 p-6 rounded-2xl border border-cyan-400 hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Real-Time Chat Application
            </h3>

            <div className="flex justify-center gap-2 mb-4 flex-wrap">
              <span className="bg-gray-800 px-3 py-1 rounded-full text-sm">React</span>
              <span className="bg-gray-800 px-3 py-1 rounded-full text-sm">Node.js</span>
              <span className="bg-gray-800 px-3 py-1 rounded-full text-sm">Express</span>
              <span className="bg-gray-800 px-3 py-1 rounded-full text-sm">Socket.io</span>
              <span className="bg-gray-800 px-3 py-1 rounded-full text-sm">MongoDB</span>
            </div>

            <p className="text-gray-400 mb-4">
              Developed a scalable real-time chat application using MERN stack and Socket.io.
              Implemented WebSocket-based instant messaging, user authentication,
              dynamic chat rooms and responsive UI.
            </p>

            <div className="flex justify-center gap-4">
              <button className="bg-cyan-500 px-4 py-2 rounded-lg">
                Live Demo
              </button>
              <button className="border border-cyan-400 px-4 py-2 rounded-lg">
                GitHub
              </button>
            </div>
          </div>

          {/* Food Delivery App */}
          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4">Food Delivery App</h3>
            <p className="text-gray-400">
              Full-stack MERN food ordering platform with authentication,
              cart system and online payment integration.
            </p>
          </div>

          {/* E-Commerce */}
          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4">E-Commerce Platform</h3>
            <p className="text-gray-400">
              Scalable online shopping system with admin dashboard,
              product management and secure authentication.
            </p>
          </div>

        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-20 px-8 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Contact Me</h2>

        <form className="max-w-2xl mx-auto flex flex-col gap-6">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="p-4 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-cyan-400"
          />

          <input 
            type="email" 
            placeholder="Your Email" 
            className="p-4 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-cyan-400"
          />

          <textarea 
            rows="5" 
            placeholder="Your Message"
            className="p-4 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-cyan-400"
          ></textarea>

          <button 
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl text-lg font-semibold transition duration-300"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-6 text-center border-t border-gray-800 text-gray-500">
        © 2026 Sunny Roy. All rights reserved.
      </footer>

    </div>
  );
}

export default App;