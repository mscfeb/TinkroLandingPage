export default function About() {
  return (
    <section id="about" className="py-20 px-5 bg-slate-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            About Tinkro Labs
          </h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            At Tinkro Labs, we believe students learn best by building. We
            bridge the gap between textbook theory and real-world application by
            bringing affordable, industry-grade robotics and STEM ecosystems
            into schools.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Our structured kits and lab setups help educators nurture critical
            thinking, coding literacy, and hands-on innovation from an early age.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border-l-4 border-blue-600 shadow-xs">
            <h3 className="font-bold text-slate-900 mb-1">Hands-On Learning</h3>
            <p className="text-sm text-slate-600">
              Activity-based kits that replace passive rote memorization.
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl border-l-4 border-blue-600 shadow-xs">
            <h3 className="font-bold text-slate-900 mb-1">
              NEP & Curriculum Aligned
            </h3>
            <p className="text-sm text-slate-600">
              Structured lesson plans tailored for Grades 4 to 12.
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl border-l-4 border-blue-600 shadow-xs">
            <h3 className="font-bold text-slate-900 mb-1">Educator Support</h3>
            <p className="text-sm text-slate-600">
              Complete teacher training and dedicated technical mentorship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
