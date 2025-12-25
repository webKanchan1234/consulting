// components/DemoRouter.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Portfolio1 from './services/portfolio/developer/Portfolio1';
import Portfolio2 from './services/portfolio/developer/Portfolio2';
import Portfolio3 from './services/portfolio/developer/Portfolio3';
import Portfolio4 from './services/portfolio/developer/Portfolio4';
import RealEstate from './services/portfolio/estate/RealEstate';
import Portfolio3D from './services/portfolio/developer/Portfolio3D';



function FigmaReactDemo() {
  return (
    <div className="min-h-screen bg-purple-600 text-white">
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Figma to React</h1>
        <p>Pixel-perfect conversions</p>
      </div>
    </div>
  );
}


export default function DemoRouter() {
  return (
    <Routes>
      <Route path="/portfolio/developer/modern" element={<Portfolio1 />} />
      <Route path="/portfolio/developer/minimal" element={<Portfolio2 />} />
      <Route path="/portfolio/developer/creative" element={<Portfolio3 />} />
      <Route path="/portfolio/developer/professional" element={<Portfolio4 />} />
      <Route path="/portfolio/developer/3d" element={<Portfolio3D />} />

      <Route path="/uiux/figma-react" element={<FigmaReactDemo />} />



      <Route path="/real-estate/estate" element={<RealEstate />} />
    </Routes>
  );
}