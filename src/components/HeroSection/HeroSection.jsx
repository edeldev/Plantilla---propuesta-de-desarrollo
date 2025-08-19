export const HeroSection = () => {
  return (
    <section>
      <h1 className="text-4xl md:text-8xl">
        Esta <span className="text-primary font-bold">plantilla </span>
        me a ayudado a cerrar{" "}
        <span className="text-primary font-bold">3 clientes en una semana</span>
      </h1>
      <div className="md:max-w-lg my-10 space-y-5">
        <p>
          Con esta plantilla lista para usar tendrás propuestas claras,
          profesionales y que venden por ti… sin gastar horas en diseño ni
          adivinar qué poner.
        </p>
        <div className="space-x-3">
          <a
            href="https://www.canva.com/design/DAGvV9_-RCM/7_zJv-OHLjH01TEtT4YdwA/view?utm_content=DAGvV9_-RCM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h327247bd1b"
            target="_blank"
            className="px-4 py-1.5 bg-gray-50 text-black rounded-md hover:bg-gray-50/80 transition-colors duration-300"
          >
            Ver plantilla
          </a>
          <a
            href="#template-form"
            className="px-4 py-1.5 bg-primary text-black rounded-md hover:bg-primary/80 transition-colors duration-300"
          >
            Obtener plantilla
          </a>
        </div>
      </div>
      <img
        src="/plantilla.webp"
        alt="plantilla propuesta web"
        className="w-auto xl:w-[800px] h-auto xl:-mt-70 xl:ml-auto xl:translate-x-40"
      />
    </section>
  );
};
