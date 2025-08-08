import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./Pages/Home";
import Schedule from "./Pages/Schedule";
import NotFound from "./Pages/NotFound";
import "./Styles/Animation.css"
import Navbar from "./Components/Navbar";
import Immediate from "./Pages/Immediate";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/message" element={<Immediate/>} />
          <Route path="*" element={<NotFound />} />

        </Routes>
    </Router>
  );
};

export default App;
