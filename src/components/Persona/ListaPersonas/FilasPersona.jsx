import { Trash, Pencil } from 'lucide-react'; // Usamos iconos de lucide-react

export function FilasPersona({ datos, eliminarPerson, onEditar }) {
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-6 py-4 font-semibold text-slate-700">{datos.nombre}</td>
      <td className="px-6 py-4">
        <span className="bg-black text-white px-3 py-1 rounded-full text-[10px] font-bold">
          ${datos.monto}
        </span>
      </td>
      <td className="px-6 py-4">
        <span className="bg-black text-white px-3 py-1 rounded-full text-[10px] font-bold">
          {datos.fecha}
        </span>
      </td>
      <td className="px-6 py-4">
        <button
          onClick={() => eliminarPerson(datos._id)}
          className="bg-red-600 rounded-2xl text-white p-2 hover:bg-red-700 transition"
        >
          <Trash size={18} />
        </button>
      </td>
      <td className="px-6 py-4">
        <button
          onClick={() => onEditar(datos)}
          className="bg-blue-600 rounded-2xl text-white p-2 hover:bg-blue-700 transition"
        >
          <Pencil size={18} />
        </button>
      </td>
    </tr>
  );
}