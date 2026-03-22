import { Categorias } from 'src/gastos/domain/gasto-categorias.enum';

export interface GastoResponseDto {
  id: string
  monto: number
  descripcion: string
  categoria: Categorias
  fecha: Date
  fechaCreacion: Date
}
