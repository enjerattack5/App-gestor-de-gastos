import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  // guardar nombre y contraseña
  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");

  // login
  const handleLogin = async (e) => {

    e.preventDefault();

    try {

     const res = await fetch(`${import.meta.env.VITE_API_URL}usuario/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nombre,
          contraseña
        })
      });

      const data = await res.json();

      console.log(data);

      if (res.ok) {

        alert("Login correcto");

        localStorage.setItem(
          "usuario",
          JSON.stringify(data.usuario)
        );

        navigate("/dashboard");

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);
      alert("Error al conectar con servidor");

    }

  };

  return (
    <section className="bg-gray-800 h-screen relative flex items-center justify-center overflow-hidden">

      {/* círculos */}
      <div className="w-[250px] h-[250px] bg-red-600 rounded-full absolute top-[10%] left-[50%]"></div>

      <div className="w-[280px] h-[280px] bg-yellow-400 rounded-full absolute top-[50%] left-[12%] lg:left-[30%]"></div>

      <div className="w-[260px] h-[260px] bg-green-400 rounded-full absolute top-[5%] left-[5%] md:left-[23%] lg:left-[30%]"></div>

      <div className="w-[280px] h-[280px] bg-blue-300 rounded-full absolute top-[50%] left-[50%]"></div>

      {/* card */}
      <div className="w-[350px] sm:w-[400px] text-center p-8 text-white z-10 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg shadow-lg">

        <img
          src="https://cdn-icons-png.flaticon.com/128/1466/1466116.png"
          alt="avatar"
          className="mx-auto w-24 mb-4"
        />

        <h1 className="text-2xl font-semibold mb-4">
          inicia sesion
        </h1>

        <hr className="border-white/20 mb-6" />

        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-4"
        >

          <input
            type="text"
            placeholder="Usuario..."
            className="w-full p-3 rounded-lg bg-white/20 outline-none placeholder-white text-white"
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            type="password"
            placeholder="contraseña..."
            className="w-full p-3 rounded-lg bg-white/20 outline-none placeholder-white text-white"
            onChange={(e) => setContraseña(e.target.value)}
          />

          <button
            type="submit"
            className="p-3 text-lg bg-blue-500 rounded-2xl hover:bg-gradient-to-r hover:from-orange-500 hover:via-pink-500 hover:to-pink-700 transition-all duration-300"
          >
            Login
          </button>

        </form>

        <p className="mt-4">
          Si eres nuevo dale click en registrarte{" "}
          <button
            onClick={() => navigate("/registro")}
            className="underline hover:text-green-200"
          >
            registrarte
          </button>
        </p>

      </div>
    </section>
  );
}

export default Login;