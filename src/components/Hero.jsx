export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20 md:py-28 px-5 text-center"
    >
      <div className="max-w-3xl mx-auto">
        <span className="inline-block bg-sky-400/15 text-sky-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Next-Gen EdTech Solutions
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-6">
          Empowering Young Innovators with{" "}
          <span className="text-sky-400">Robotics & STEM</span>
        </h1>
        <p className="text-slate-300 text-lg mb-8 leading-relaxed">
          Tinkro Labs equips schools and students with hands-on Robotics Kits,
          STEM Lab Kits, and complete innovation lab setups to turn curiosity
          into real-world engineering skills.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#products"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Explore Products
          </a>
          <a
            href="#contact"
            className="border-2 border-white hover:bg-white hover:text-slate-900 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
