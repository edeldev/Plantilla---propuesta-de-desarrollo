import { IconCheck } from "@tabler/icons-react";
import { whyChooseTemplate } from "../../utils/whyChooseTemplate";

export const WhyChooseTemplateSection = () => {
  return (
    <section className="mt-15">
      <h2 className="text-2xl md:text-4xl font-semibold mb-5">
        ¿Por qué elegir nuestra{" "}
        <span className="text-primary font-bold">plantilla?</span>
      </h2>

      <div className="space-y-4">
        {whyChooseTemplate.map((template) => (
          <div key={template.id} className="flex gap-2">
            <div className="bg-green-500 rounded-lg self-start">
              <IconCheck className="text-white p-1" />
            </div>
            <h3>
              <span className="font-bold">{template.title}</span>
              {template.description}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};
