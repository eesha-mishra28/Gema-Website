import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkshopInfo from "./components/WorkshopInfo";
import LearningOutcomes from "./components/LearningOutcomes";
import WhyJoin from "./components/WhyJoin";
import Schedule from "./components/Schedule";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <WorkshopInfo />
        <LearningOutcomes />
        <WhyJoin />
        <Schedule />
        <Testimonials />
        <FAQ />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
