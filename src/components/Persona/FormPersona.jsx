import { useFormik } from "formik";
import { InitialValues, ValidationSchema } from "./FormPersona.form";
import ApiDatos from "../../services/ApiDatos";
import Swal from "sweetalert2";

export function FormPersona({ datosPerson, onSuccess }) {
  const formik = useFormik({
    initialValues: InitialValues(datosPerson),
    validationSchema: ValidationSchema(),
    enableReinitialize: true,
    validateOnChange: false,
    onSubmit: async (formValue) => {
      try {
        if (!datosPerson) {
          await ApiDatos.postDatos(formValue);
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Gasto guardado",
            showConfirmButton: false,
            timer: 1500,
          });
          formik.resetForm();
        } else {
          await ApiDatos.updatePersona(datosPerson._id, formValue);
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Gasto actualizado",
            showConfirmButton: false,
            timer: 1500,
          });
        }
        if (onSuccess) onSuccess();
      } catch (error) {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo guardar el gasto",
        });
      }
    }
  });

  return (
    <div>
      <form className="max-w-md mx-auto" onSubmit={formik.handleSubmit} noValidate>
        <div className="relative z-0 w-full mb-5 group">
          <input 
            type="text" 
            name="nombre" 
            className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-black peer" 
            placeholder=" "
            onChange={formik.handleChange}
            value={formik.values.nombre}
          />
          <span className='text-red-600 text-xs'>{formik.errors.nombre}</span>
          <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Nombre del gasto</label>
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <input 
            type="number" 
            name="monto" 
            className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-black peer" 
            placeholder=" "
            onChange={formik.handleChange}
            value={formik.values.monto}
          />
          <span className='text-red-600 text-xs'>{formik.errors.monto}</span>
          <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Monto</label>
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <input 
            type="date" 
            name="fecha" 
            className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-black peer" 
            placeholder=" "
            onChange={formik.handleChange}
            value={formik.values.fecha}
          />
          <span className='text-red-600 text-xs'>{formik.errors.fecha}</span>
          <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Fecha</label>
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <select
            name="nomuser"
            className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-black"
            onChange={formik.handleChange}
            value={formik.values.nomuser}
          >
            <option value="">Selecciona una categoría</option>
            <option value="Comida">🍔 Comida</option>
            <option value="Transporte">🚗 Transporte</option>
            <option value="Salud">💊 Salud</option>
            <option value="Educación">🛍 Compras</option>
            <option value="Entretenimiento">🎬 Entretenimiento</option>
            <option value="Servicios">💡 Servicios</option>
          </select>
          <span className='text-red-600 text-xs'>{formik.errors.nomuser}</span>
        </div>

        <button type="submit" className="text-white bg-black hover:bg-gray-800 font-medium rounded-2xl w-full py-2.5 transition-all">
          {!datosPerson ? "Guardar Gasto" : "Actualizar Gasto"}
        </button>
      </form>
    </div>
  );
}