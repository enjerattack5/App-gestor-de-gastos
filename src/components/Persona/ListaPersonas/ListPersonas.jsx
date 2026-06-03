import { FilasPersona } from './FilasPersona';

export function ListPersonas({ datos, eliminarPerson, onEditar }) {
  return (
    <table className="w-full text-left">
      <thead className="bg-slate-50 text-slate-400 text-[11px] uppercase tracking-widest font-bold">
        <tr>
          <th className="px-6 py-4">Nombre</th>
          <th className="px-6 py-4">Monto</th>
          <th className="px-6 py-4">Fecha</th>
          <th className="px-6 py-4">Eliminar</th>
          <th className="px-6 py-4">Editar</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-50">
        {datos.map((gasto) => (
          <FilasPersona 
            key={gasto._id} 
            datos={gasto} 
            eliminarPerson={eliminarPerson}
            onEditar={onEditar}
          />
        ))}
      </tbody>
    </table>
  );
}