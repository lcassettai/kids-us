import { Gasto } from "src/gastos/domain/gasto.entity"
import { GastoResponseDto } from "../dtos/gasto-response.dto"

export function toGastoResponse(gasto: Gasto): GastoResponseDto {
    return {
        id: gasto.id,
        monto: gasto.monto,
        descripcion: gasto.descripcion,
        categoria: gasto.categoria,
        fecha: gasto.fecha,
        fechaCreacion: gasto.fechaCreacion
    }
}

export function toGastoResponseList(gastos: Gasto[]): GastoResponseDto[] {
    return gastos.map(toGastoResponse)
}