import { productsData } from "../data/productsData";

export default function Products({ onEnquire }) {
  return (
    <section id="products" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Our Educational Solutions
          </h2>
          <p className="text-slate-600">
            Practical tools built to foster problem-solving and engineering in
            every classroom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productsData.map((product) => (
            <article
              key={product.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                  {product.tag}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {product.title}
                </h3>
                <p className="text-slate-600 text-sm mb-6 flex-grow">
                  {product.description}
                </p>
                <button
                  type="button"
                  onClick={() => onEnquire(product.title)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
