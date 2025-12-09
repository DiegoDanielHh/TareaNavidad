import { Link, Routes, Route } from "react-router-dom";
import PagInicio from "./PagInicio.jsx";
import PagTradiciones from "./PagTradiciones.jsx";
import PagDecoraciones from "./PagDecoraciones.jsx";
import PagContacto from "./PagContacto.jsx";
import PagGastronomia from "./PagGastronomia.jsx";

function Principal() {
  return (
    <div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-danger fixed-top">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Navidad 🎄</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menuNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/tradiciones">Tradiciones</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/gastronomia">Gastronomia</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/decoraciones">Decoraciones</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contacto">Contacto</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="contenido-principal">
        <Routes>
          <Route path="/" element={<PagInicio />} />
          <Route path="/tradiciones" element={<PagTradiciones />} />
          <Route path="/gastronomia" element={<PagGastronomia />} />
          <Route path="/decoraciones" element={<PagDecoraciones />} />
          <Route path="/contacto" element={<PagContacto />} />
        </Routes>
      </div>

      <footer className="bg-danger text-white text-center p-3 fixed-bottom">
        <p>Hecho por: Diego Daniel Huayhua Huayhua - 2025</p>
      </footer>

    </div>
  );
}

export default Principal;
