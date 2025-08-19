import { includesData } from "../../utils/includesData";

export const IncludeSection = () => {
  return (
    <section className="mt-15">
      <h2 className="text-2xl md:text-4xl font-semibold mb-5">¿Qué incluye?</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {includesData.map(({ id, icon: Icon, title, description }) => (
          <div
            key={id}
            className="bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:scale-105 transition-transform"
          >
            <Icon stroke={1} className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{title}</h3>
            <p className="text-gray-300">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
