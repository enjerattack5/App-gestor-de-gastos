import { Routes, Route, Navigate } from "react-router-dom";
import { Home, Gestion, Resultados, Dashoard } from "../pages";
import { AdminLayouts } from "../layouts";
import { FormPersona } from "../components/Persona";
import { Login } from "../pages/Login";
import { Registro} from "../pages/Login";

function Rutas() {

  const loadLayout = (Layout, Page) => {
    return (
      <Layout>
        <Page />
      </Layout>
    );
  };

  return (
    <Routes>

      {/* LOGIN */}
      <Route path="/" element={<Login />} />

      {/*registro*/}
      <Route path="/registro"element={<Registro/>}/>

      {/* DASHBOARD */}
      <Route
        path="/dashboard"
        element={loadLayout(AdminLayouts, Dashoard)}
      />

      <Route
        path="/home"
        element={loadLayout(AdminLayouts, Home)}
      />

      <Route
        path="/gestion"
        element={loadLayout(AdminLayouts, Gestion)}
      />

      <Route
        path="/resultados"
        element={loadLayout(AdminLayouts, Resultados)}
      />

      <Route
        path="/persona"
        element={loadLayout(AdminLayouts, FormPersona)}
      />

      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default Rutas;