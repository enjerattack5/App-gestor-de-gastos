import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Chart from "react-apexcharts";

export function Home() {
  const [cargando, setCargando] = useState(true);
  const [datosGrafica, setDatosGrafica] = useState(Array(12).fill(0));

  useEffect(() => {
    const obtenerEstadisticas = async () => {
      try {
        // 1. Obtener el ID del usuario logueado desde localStorage
        const usuario = JSON.parse(localStorage.getItem("usuario"));
        const userId = usuario?._id;

        if (!userId) {
          throw new Error("No se encontró el ID del usuario. Inicia sesión nuevamente.");
        }

        // 2. Llamar al endpoint de estadísticas (protegido)
        const respuesta = await axios.get("http://localhost:4000/api/persona/estadisticas", {
          headers: {
            "X-User-Id": userId
          }
        });

        // 3. La respuesta tiene la estructura: { ok, data, message }
        //    donde 'data' es un array de 12 números (totales por mes)
        if (respuesta.data.ok && Array.isArray(respuesta.data.data)) {
          setDatosGrafica(respuesta.data.data);
        } else {
          throw new Error("Formato de datos inesperado");
        }
      } catch (error) {
        console.error("Error al obtener estadísticas:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: error.message || "No se pudieron cargar los datos de la gráfica",
        });
      } finally {
        setCargando(false);
      }
    };

    obtenerEstadisticas();
  }, []); // Se ejecuta solo al montar el componente

  // Configuración de la gráfica con ApexCharts
  const chartConfig = {
    series: [
      {
        name: "Gastos",
        data: datosGrafica,
      },
    ],
    options: {
      chart: {
        type: "bar",
        toolbar: {
          show: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      colors: ["#1E2235"],
      plotOptions: {
        bar: {
          columnWidth: "40%",
          borderRadius: 5,
        },
      },
      xaxis: {
        categories: [
          "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
          "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
        ],
        labels: {
          style: {
            colors: "#616161",
            fontSize: "12px",
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: "#616161",
            fontSize: "12px",
          },
        },
      },
      grid: {
        borderColor: "#dddddd",
        strokeDashArray: 5,
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: function (val) {
            return `$${val}`;
          },
        },
      },
    },
  };

  if (cargando) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl font-semibold text-gray-600">Cargando estadísticas...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Gráfica de Gastos</h1>
        <p className="text-gray-500 mb-6">Tus gastos por mes</p>

        <Chart
          options={chartConfig.options}
          series={chartConfig.series}
          type="bar"
          height={350}
        />
      </div>
    </div>
  );
}