import { Inject, Injectable } from '@nestjs/common';
import { GASTO_REPOSITORY, type IGastoRepository } from 'src/gastos/domain/gasto.repository.interface';
import { CreateGastoDto } from '../dtos/create-gasto.dto';
import { GastoResponseDto } from '../dtos/gasto-response.dto';
import { Gasto } from 'src/gastos/domain/gasto.entity';
import { toGastoResponse } from '../mappers/gasto.mapper';

@Injectable()
export class CreateGastoUseCase {
    constructor(
        @Inject(GASTO_REPOSITORY)
        private readonly repository: IGastoRepository
    ) { }

    execute(datos: CreateGastoDto): GastoResponseDto {
        const id = crypto.randomUUID();
        const fecha = new Date(datos.fecha);
        const nuevoGasto = new Gasto(id, datos.monto, datos.descripcion, datos.categoria, fecha);

        const gasto = this.repository.save(nuevoGasto);
        return toGastoResponse(gasto)
    }
}