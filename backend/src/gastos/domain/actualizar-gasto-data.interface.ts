import { Categorias } from "./gasto-categorias.enum";

export interface ActualizarGastoData {
    monto?: number,
    descripcion?: string,
    categoria?: Categorias,
    fecha?: Date
}