import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GASTO_REPOSITORY, type IGastoRepository } from 'src/gastos/domain/gasto.repository.interface';
import { UpdateGastoDto } from '../dtos/update-gasto.dto';
import { GastoResponseDto } from '../dtos/gasto-response.dto';
import { toGastoResponse } from '../mappers/gasto.mapper';

@Injectable()
export class UpdateGastoUseCase {
    constructor(
        @Inject(GASTO_REPOSITORY)
        private readonly repository: IGastoRepository
    ) { }

    execute(id: string, datos: UpdateGastoDto): GastoResponseDto {
        const gasto = this.repository.findById(id);

        if (!gasto) {
            throw new NotFoundException(`Gasto con id ${id} no encontrado`);
        }

        const fecha = datos.fecha !== undefined ? new Date(datos.fecha) : undefined

        gasto.update({
            monto: datos.monto,
            descripcion: datos.descripcion,
            categoria: datos.categoria,
            fecha
        })

        return toGastoResponse(this.repository.update(gasto))
    }
}