import { useState, useEffect } from "react";
import ApiDatos from "../../services/ApiDatos";
import Swal from "sweetalert2";
import { Dialog } from '@headlessui/react';
import { FormPersona } from "../../components/Persona";
import { ListPersonas } from '../../components/Persona/ListaPersonas/ListPersonas';

export function Dashoard() {
  const [datos, setDatos] = useState([]);
  const [open, setOpen] = useState(false);
  const [gastoEditar, setGastoEditar] = useState(null); // Nuevo estado para editar

  const datosBd = async () => {
    const datosbd = await ApiDatos.getDatos();
    setDatos(datosbd.data);
  };

  const eliminarPerson = (id) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Este gasto se eliminará permanentemente",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await ApiDatos.deletePersona(id);
          await datosBd();
          Swal.fire("Eliminado", "El gasto fue eliminado", "success");
        } catch (error) {
          Swal.fire("Error", "No se pudo eliminar", "error");
        }
      }
    });
  };

  const handleOpenNew = () => {
    setGastoEditar(null); // limpiamos edición
    setOpen(true);
  };

  const handleEditar = (gasto) => {
    setGastoEditar(gasto);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setGastoEditar(null);
  };

  const onSuccess = async () => {
    await datosBd();
    handleClose();
  };

  useEffect(() => {
    datosBd();
  }, []);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Mis Gastos</h1>
        <p className="text-slate-500 text-sm">Gestiona y analiza tus gastos.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-slate-800">Lista de Gastos</h2>
          <button 
            onClick={handleOpenNew} 
            className="bg-black px-4 py-2 rounded-2xl hover:bg-gray-700 text-white font-bold transition"
          >
            + Agregar Gasto
          </button>
        </div>
        <div className="overflow-x-auto">
          <ListPersonas 
            datos={datos} 
            eliminarPerson={eliminarPerson} 
            onEditar={handleEditar}
          />
        </div>
      </div>

      <Dialog open={open} onClose={handleClose} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-sm rounded bg-white p-6 shadow-xl">
            <Dialog.Title className="text-lg font-bold mb-4">
              {gastoEditar ? "Editar Gasto" : "Nuevo Gasto"}
            </Dialog.Title>
            <FormPersona datosPerson={gastoEditar} onSuccess={onSuccess} />
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}