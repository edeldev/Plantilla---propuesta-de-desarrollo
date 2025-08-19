export const Footer = () => {
  return (
    <footer className="text-center mt-16">
      <h3 className="text-2xl md:text-4xl font-semibold">
        Quiero la <span className="text-primary font-bold">plantilla</span>
      </h3>
      <p className="mt-0.5 max-w-2xl mx-auto text-gray-100">
        La diferencia entre un 'lo pensaré' y un 'sí, quiero' está en tu
        propuesta.
      </p>
      <div className="mt-7">
        <a
          href="#template-form"
          className="py-3 px-5 bg-primary text-black rounded-md hover:bg-primary/80 transition-colors duration-300"
        >
          Obtenerla ahora
        </a>
      </div>
    </footer>
  );
};
