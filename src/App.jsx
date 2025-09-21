import React from "react";
import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaNodeJs, } from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb, SiJavascript } from "react-icons/si";
import { FaEnvelope, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";



function App() {
  return (
    <div className="scroll-smooth font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50 flex justify-between items-center px-8 py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
        Portfolio
        </h1>
        <ul className="hidden md:flex space-x-6 font-medium">
          <li><a href="#home" className="hover:text-indigo-500 transition">Home</a></li>
          <li><a href="#about" className="hover:text-indigo-500 transition">About</a></li>
          <li><a href="#skills" className="hover:text-indigo-500 transition">Skills</a></li>
          <li><a href="#projects" className="hover:text-indigo-500 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-indigo-500 transition">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col-reverse md:flex-row items-center justify-center h-screen px-8 
                   bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 pt-20"
      >
        <div className="md:w-1/2 text-center md:text-left space-y-6 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Krupali Khakhkhar
            </span>
          </h2>
          <p className="text-lg text-slate-700 max-w-md mx-auto md:mx-0">
            A passionate Web Developer creating modern, responsive & user-friendly websites.
          </p>
          <a
            href="#projects"
            className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition inline-block"
          >
            View Projects
          </a>
        </div>

        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <img
            src="src\assets\1u22qb3c.png"
            alt="Web Developer Illustration"
            className="rounded-4xl shadow-lg w-80 md:w-[400px]"
          />
        </div>
      </section>

      {/* About Section */}
<section id="about" className="px-6 py-20 bg-white">
  <h3 className="text-4xl font-bold text-center text-slate-900 mb-10">
    
  </h3>

  <div className="flex flex-col md:flex-row items-center justify-center gap-24">
    {/* Image */}
    <img
      src="https://img.freepik.com/free-vector/website-designer-concept-illustration_114360-4449.jpg"
      alt="About Developer"
      className="w-72 md:w-96 rounded-lg shadow-md"
    />

    {/* About Text */}
    <div className="flex flex-col gap-6 max-w-xl text-center md:text-left">
      {/* Paragraph 1 */}
      <p className="text-slate-600 text-lg leading-relaxed">
       ✨ “I’m a <span className="font-semibold">full-stack developer</span> who enjoys turning ideas into real, usable websites. Beyond coding, I focus on problem-solving, collaboration, and continuous learning.I believe every project is a chance to grow and every bug is an opportunity to learn.”
      </p>

    </div>
  </div>
</section>


      {/* Skills Section */}
      <section id="skills" className="px-6 py-20 bg-gradient-to-br from-indigo-50 to-pink-50">
        <h3 className="text-4xl font-bold text-center text-slate-900 mb-10">Skills</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{ icon: FaHtml5, name: "HTML" }, { icon: FaCss3Alt, name: "CSS" }, { icon: SiJavascript, name: "JavaScript" },
          { icon: SiTailwindcss, name: "Tailwind CSS" }, { icon: FaBootstrap, name: "Bootstrap" }, { icon: FaReact, name: "React.js" },
          { icon: FaNodeJs, name: "Node.js" }, { icon: SiExpress, name: "Express.js" }, { icon: SiMongodb, name: "MongoDB" }
          ].map((skill, i) => (
            <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <skill.icon className="text-5xl mx-auto mb-3" style={{ color: skill.name === "HTML" ? "orange" : skill.name === "CSS" ? "blue" : skill.name === "JavaScript" ? "#f7df1e" : skill.name === "Tailwind CSS" ? "#06b6d4" : skill.name === "Bootstrap" ? "#6f42c1" : skill.name === "React.js" ? "#61dafb" : skill.name === "Node.js" ? "#3c873a" : skill.name === "Express.js" ? "#000" : "green" }} />
              <p className="text-lg font-semibold">{skill.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section
      <section id="projects" className="px-6 py-20 bg-white">
        <h3 className="text-4xl font-bold text-center text-slate-900 mb-10">
          Projects
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              id: 1,
              title: "Razorpay",
              description: "",
              image: "https://bsmedia.business-standard.com/_media/bs/img/article/2020-08/13/full/1597309837-7212.jpg?im=FeatureCrop,size=(826,465)",
              link: ""
            },
            {
              id: 2,
              title: "Airbnb Clone",
              description: "A modern Airbnb-inspired web app with dynamic listings.",
              image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*EeUSITAmhPij7jNFHaltJw.jpeg",
              link: "https://github.com/yourusername/airbnb-clone"
            },
            {
              id: 3,
              title: "Shapely Demo",
              description: "My personal portfolio website built with React and Tailwind CSS.",
              image: "https://i0.wp.com/themes.svn.wordpress.org/shapely/1.2.19/screenshot.png",
              link: "https://github.com/yourusername/portfolio"
            }
          ].map((project) => (
            <div
              key={project.id}
              className="bg-gray-100 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </section> */}


      {/* Projects Section */}
<section id="projects" className="px-6 py-20 bg-white">
  <h3 className="text-4xl font-bold text-center text-slate-900 mb-10">
    Projects
  </h3>

  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
    {[
      {
        id: 1,
        title: "Razorpay",
        builtWith: " JavaScript ,React, Tailwind CSS",
        description: "A fintech-inspired web application replicating the Razorpay payment gateway interface. Focused on building a modern, responsive UI with smooth interactions, clean design, and scalability for future features.",
        image: "https://bsmedia.business-standard.com/_media/bs/img/article/2020-08/13/full/1597309837-7212.jpg?im=FeatureCrop,size=(826,465)",
        liveDemo: "https://razorkru.netlify.app/",
        github: "https://github.com/kkhakhkhar24-coder/Razorpay"
      },
      {
        id: 2,
        title: "Airbnb",
        builtWith: "JavaScript , React, Tailwind CSS",
        description: "A rental platform demo inspired by Airbnb. Designed with reusable React components and Tailwind styling to showcase property listings, filters, and responsive layouts for a seamless user experience.",
        image: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*EeUSITAmhPij7jNFHaltJw.jpeg",
        liveDemo: "https://airbndlivepro.netlify.app/",
        github: "https://github.com/kkhakhkhar24-coder/airbnb"
      },
      {
        id: 3,
        title: "Shapely Demo Website",
        builtWith: "HTML, CSS, Bootstrap",
        description: "A portfolio-style demo website inspired by the Shapely WordPress theme. Built to practice responsive design principles, structured layouts, and elegant UI sections like hero, services, and contact forms.",
        image: "https://i0.wp.com/themes.svn.wordpress.org/shapely/1.2.19/screenshot.png",
        liveDemo: "https://shepelydemolive.netlify.app/",
        github: "https://github.com/kkhakhkhar24-coder/shapely-Demo-Website"
      },

      {
        id: 4,
  title: "TripAdvisor Clone",
   builtWith: "HTML, CSS, Bootstrap",
  description: "A travel and review web app inspired by TripAdvisor.This project simulates a real-world travel platform, allowing users to explore hotels, restaurants, and attractions, read and submit reviews, and interact with an intuitive, visually appealing interface.",
  image: "https://play-lh.googleusercontent.com/0bVWd4JrgMjL8WpmoofRwa0gZYO4C7Bq9hR17IZkhy-uFvVt7fStvwPmwFbQcsKrSrc=w416-h235-rw",
  liveDemo: "https://tripadvisorlive.netlify.app/",
  github: "https://github.com/kkhakhkhar24-coder/new1"
}

      

    ].map((project) => (
      <div
        key={project.id}
        className="bg-gray-100 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-5">
          <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
          <p className="text-gray-600 mb-2">
            <strong>Built With:</strong> {project.builtWith}
          </p>
          <p className="text-gray-700 mb-4">{project.description}</p>
          <div className="flex gap-4">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>




     

  {/* Creative Contact Section */}
<section
  id="contact"
  className="px-6 py-20 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200"
>
  <h3 className="text-4xl font-bold text-center text-slate-900 mb-10">
    Let's Connect
  </h3>

  <div className="flex justify-center gap-8 flex-wrap">
    {/* Email */}
    <a
      href=""
      className="bg-white p-5 rounded-full shadow-lg hover:scale-110 transition transform text-indigo-500 text-3xl flex items-center justify-center"
      title="Email"
    >
      <FaEnvelope />
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/kkhakhkhar24-coder"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white p-5 rounded-full shadow-lg hover:scale-110 transition transform text-black text-3xl flex items-center justify-center"
      title="GitHub"
    >
      <FaGithub />
    </a>

    {/* LinkedIn */}
    <a
      href=""
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white p-5 rounded-full shadow-lg hover:scale-110 transition transform text-blue-700 text-3xl flex items-center justify-center"
      title="LinkedIn"
    >
      <FaLinkedin />
    </a>

    {/* Twitter */}
    <a
      href=""
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white p-5 rounded-full shadow-lg hover:scale-110 transition transform text-blue-400 text-3xl flex items-center justify-center"
      title="Twitter"
    >
      <FaTwitter />
    </a>
  </div>

  <p className="text-center text-gray-700 mt-10 text-lg">
    Feel free to reach out! I'm open to projects, collaborations, or just saying hi 👋
  </p>
</section>
    </div>
    
  );


}


export default App;

