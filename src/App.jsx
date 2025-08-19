import {
  HeroSection,
  FormSection,
  ReviewSection,
  WhyChooseTemplateSection,
  IncludeSection,
  Footer,
} from "./components";

function App() {
  return (
    <main className="py-20 px-3 md:px-0 bg-gradient-to-b from-[#020243] from-1% to-red-800 to-99%">
      <div className="container mx-auto">
        <HeroSection />

        <FormSection />

        <ReviewSection />

        <WhyChooseTemplateSection />

        <IncludeSection />

        <Footer />
      </div>
    </main>
  );
}

export default App;
