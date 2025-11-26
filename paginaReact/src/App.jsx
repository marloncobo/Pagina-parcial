import { BrowserRouter, Routes, Route } from "react-router-dom";
import StarsBackground from "./components/StarsBackground";

// Home
import Home from "./pages/home.jsx"; 
import Resources from "./pages/Resources.jsx";
import Howto from "./pages/Howto.jsx";

//juego;

// Índices
import JavaIndex from "./pages/java/JavaIndex.jsx";
import PythonIndex from "./pages/python/PythonIndex.jsx";

// Java temas
import Poo from "./pages/java/Poo.jsx";
import Clase from "./pages/java/Clase.jsx";
import MetodoAtributo from "./pages/java/MetodoAtributo.jsx";
import Visibilidad from "./pages/java/Visibilidad.jsx";
import Encapsulamiento from "./pages/java/Encapsulamiento.jsx";
import Constructores from "./pages/java/Constructores.jsx";
import HerenciaAgregacion from "./pages/java/HerenciaAgregacion.jsx";
import Abstractos from "./pages/java/Abstractos.jsx";
import FinalJ from "./pages/java/Final.jsx";
import Interfaces from "./pages/java/Interfaces.jsx";
import Excepciones from "./pages/java/Excepciones.jsx";
import Hilos from "./pages/java/Hilos.jsx";
import Listas from "./pages/java/Listas.jsx";
import EnumJ from "./pages/java/Enum.jsx";
import JavaFX from "./pages/java/JavaFX.jsx";
import Serializacion from "./pages/java/Serializacion.jsx";

// Python temas
import EstructurasControl from "./pages/python/EstructurasControl.jsx";
import Colecciones from "./pages/python/Colecciones.jsx";

export default function App() {
  return (
    <>
      {/* Fondo de toda la página */}
      <StarsBackground />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recursos" element={<Resources />} />
          <Route path="/como-instalar" element={<Howto />} />

          {/* Índices */}
          <Route path="/java" element={<JavaIndex />} />
          <Route path="/python" element={<PythonIndex />} />

          {/* Java */}
          <Route path="/java/poo" element={<Poo />} />
          <Route path="/java/clase" element={<Clase />} />
          <Route path="/java/metodo-atributo" element={<MetodoAtributo />} />
          <Route path="/java/visibilidad" element={<Visibilidad />} />
          <Route path="/java/encapsulamiento" element={<Encapsulamiento />} />
          <Route path="/java/constructores" element={<Constructores />} />
          <Route path="/java/herencia-agregacion" element={<HerenciaAgregacion />} />
          <Route path="/java/abstractos" element={<Abstractos />} />
          <Route path="/java/final" element={<FinalJ />} />
          <Route path="/java/interfaces" element={<Interfaces />} />
          <Route path="/java/excepciones" element={<Excepciones />} />
          <Route path="/java/hilos" element={<Hilos />} />
          <Route path="/java/listas" element={<Listas />} />
          <Route path="/java/enum" element={<EnumJ />} />
          <Route path="/java/javafx" element={<JavaFX />} />
          <Route path="/java/serializacion" element={<Serializacion />} />

          {/* Python */}
          <Route path="/python/estructuras-control" element={<EstructurasControl />} />
          <Route path="/python/colecciones" element={<Colecciones />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
