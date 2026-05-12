import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import FeatureCards from "./components/FeatureCards"
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer"

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <FeatureCards />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App