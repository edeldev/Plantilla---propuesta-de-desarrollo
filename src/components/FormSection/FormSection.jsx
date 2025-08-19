import { IconBrandWhatsapp } from "@tabler/icons-react";
import { useState } from "react";

export const FormSection = () => {
  const [form, setForm] = useState({ nombre: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mensaje = `Hola, soy ${form.nombre}. Mi correo es ${form.email}. Quiero la plantilla`;
    const url = `https://wa.me/528123697420?text=${encodeURIComponent(
      mensaje
    )}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="template-form"
      className="text-center space-y-7 mt-7 scroll-mt-5"
    >
      <h2 className="text-2xl md:text-4xl font-semibold">
        Obtenga nuestra{" "}
        <span className="text-primary font-bold">plantilla </span>ahora
      </h2>

      <div className="bg-white p-10 rounded-2xl shadow-md w-full md:max-w-xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            className="text-gray-500 w-full border rounded-xl px-4 py-3 focus:outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="text-gray-500 w-full border rounded-xl px-4 py-3 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white font-medium py-4 rounded-xl hover:bg-green-700 transition cursor-pointer"
          >
            <IconBrandWhatsapp size={20} />
            Obtener plantilla por Whatsapp
          </button>
        </form>
      </div>
    </section>
  );
};
