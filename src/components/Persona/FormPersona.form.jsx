import * as YUP from "yup";

export function InitialValues(datosPerson){
    return{
        nombre: datosPerson?.nombre || "",
        monto: datosPerson?.monto || "",
        fecha: datosPerson?.fecha || "",
        nomuser: datosPerson?.nomuser || "",
    }
}

export function ValidationSchema(){
    return YUP.object({
       nombre: YUP.string().required("No puede ir vacío"),

       monto: YUP.number()
       .required("El monto es requerido"),

       fecha: YUP.string()
       .required("La fecha es requerida"),

       nomuser: YUP.string()
    })
}