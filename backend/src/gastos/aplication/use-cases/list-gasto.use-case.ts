import { Inject, Injectable } from '@nestjs/common';
import { GASTO_REPOSITORY, type IGastoRepository } from 'src/gastos/domain/gasto.repository.interface';
import { GastoResponseDto } from '../dtos/gasto-response.dto';
import { Gasto } from 'src/gastos/domain/gasto.entity';
import { toGastoResponseList } from '../mappers/gasto.mapper';

@Injectable()
export class ListGastosUseCase {
    constructor(
        @Inject(GASTO_REPOSITORY)
        private readonly repository: IGastoRepository
    ) { }

    execute(): GastoResponseDto[] {
        const gastos: Gasto[] = this.repository.findAll();
        return toGastoResponseList(gastos)
    }
}