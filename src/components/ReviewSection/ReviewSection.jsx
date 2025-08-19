export const ReviewSection = () => {
  return (
    <section className="mt-15">
      <h2 className="text-2xl md:text-4xl font-semibold mb-5">
        Mira lo que dicen nuestros clientes
      </h2>

      <div className="grid grid-cols-2 gap-3">
        <img src="/client-one.webp" alt="review client one" />
        <img src="/client-two.webp" alt="review client two" />
      </div>
    </section>
  );
};
