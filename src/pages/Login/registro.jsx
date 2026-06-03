import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Registro() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      console.log("URL:", import.meta.env.VITE_API_URL);
      const res = await fetch(`${import.meta.env.VITE_API_URL}usuario/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          contraseña,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Usuario creado correctamente");
        navigate("/login");
      } else {
        alert(data.message || "Error al registrar");
      }
    } catch (error) {
      console.log(error);
      alert("Error al conectar con servidor");
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-pink-500 min-h-screen flex flex-col justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
          Registro
        </h1>

        <form className="space-y-6" onSubmit={handleRegister}>
          <div>
            <label className="block text-gray-700 font-bold mb-2">
              Nombre
            </label>

            <input
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-400"
              type="text"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">
              Contraseña
            </label>

            <input
              onChange={(e) => setContraseña(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-400"
              type="password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-700 hover:bg-purple-900 text-white font-bold py-2 px-4 rounded-lg"
          >
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
}

export default Registro;