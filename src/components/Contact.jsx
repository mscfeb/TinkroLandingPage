import { useState } from "react";

export default function Contact({ selectedProduct }) {
 const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: selectedProduct
      ? `Hi Tinkro Labs, I would like to enquire about ${selectedProduct}.`
      : "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  

  const validate = () => {
    const newErrors = {};
    if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      newErrors.mobile = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setFormData({ name: "", email: "", mobile: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 px-5">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Get in Touch
          </h2>
          <p className="text-slate-600">
            Have questions about setting up a lab or ordering kits? Send us an
            enquiry.
          </p>
        </div>

        {submitted && (
          <div
            role="alert"
            className="bg-green-50 border border-green-300 text-green-800 px-4 py-3 rounded-lg mb-6 font-medium"
          >
            Thank you! Your enquiry has been submitted. The Tinkro Labs team
            will contact you shortly.
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white p-6 sm:p-8 border border-slate-200 rounded-xl shadow-xs space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-slate-900 mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-slate-900 mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@school.edu"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
              {errors.email && (
                <p className="text-red-600 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="mobile"
                className="block text-sm font-semibold text-slate-900 mb-1.5"
              >
                Mobile Number *
              </label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
              {errors.mobile && (
                <p className="text-red-600 text-xs mt-1">{errors.mobile}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-slate-900 mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell us about your school or kit requirements..."
              value={formData.message}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
            {errors.message && (
              <p className="text-red-600 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </section>
  );
}
