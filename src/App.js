import React from 'react';
import './App.css';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Introduccion from './pages/Introduccion';
import Objetivos from './pages/Objetivos';
import Evidencias from './pages/Evidencias';
import ReflexionFinal from './pages/ReflexionFinal';
import Conclusion from './pages/Conclusion';
import Anexos from './pages/Anexos';

// Cada Route es una "pantalla" distinta con su propia URL.
// Usamos HashRouter porque GitHub Pages no soporta rutas normales.
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="introduccion" element={<Introduccion />} />
          <Route path="objetivos" element={<Objetivos />} />
          <Route path="evidencias" element={<Evidencias />} />
          <Route path="reflexion" element={<ReflexionFinal />} />
          <Route path="conclusion" element={<Conclusion />} />
          <Route path="anexos" element={<Anexos />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
