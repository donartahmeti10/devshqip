import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import HomePage from "./pages/HomePage";
import Webfaqe from "./components/components/Website";
import MultiPage from "./components/components/MultiPage";
import SocialDesigns from "./components/components/SocialDesigns";
import StoriesReels from "./components/components/StoriesReels";
import GoogleBusiness from "./components/components/GoogleBusiness";
import SEO from "./components/components/Seo";
import Impressum from "./components/components/Impressum";
import Datenschutz from "./components/components/Datenschutz";
import Logo from "./components/components/Logo";
import DomainEmail from "./components/components/DomainEmail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/website" element={<Webfaqe />} />
        <Route path="/multipage" element={<MultiPage />} />
        <Route path="/social-design" element={<SocialDesigns />} />
        <Route path="/storiesreels" element={<StoriesReels />} />
        <Route path="/googlebusiness" element={<GoogleBusiness />} />
        <Route path="/seo" element={<SEO />} />
         <Route path="/impressum" element={<Impressum />} />
         <Route path="/datenschutz" element={<Datenschutz />} />
         <Route path="/logo" element={<Logo />} />
         <Route path="/domain-email" element={<DomainEmail />} />
      </Routes>
    </Router>
  );
}

export default App;
