import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home, Auth, Orders } from "./pages";
import Header from "./components/shared/Header";
import Hero from "./components/shared/Hero";
import Features from "./components/shared/Features";
import Pricing from "./components/shared/Pricing";



function App() {
  return (
    <div className="min-h-screen bg-green-500 text-white overflow-hidden">
      <Router>
        <Header />
        <Hero />
        <Features />
        <Pricing />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App 
