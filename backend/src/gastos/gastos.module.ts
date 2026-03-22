import { Module } from '@nestjs/common';
import { GastosController } from './presentation/gastos.controller';
import { CreateGastoUseCase } from './aplication/use-cases/create-gasto.use-case';
import { ListGastosUseCase } from './aplication/use-cases/list-gasto.use-case';
import { GASTO_REPOSITORY } from './domain/gasto.repository.interface';
import { InMemoryGastoRepository } from './infrastructure/in-memory-gasto.repostiroy';
import { UpdateGastoUseCase } from './aplication/use-cases/update-gasto.use-case';

@Module({
    controllers: [GastosController],
    providers: [
        CreateGastoUseCase,
        ListGastosUseCase,
        UpdateGastoUseCase,
        {
            provide: GASTO_REPOSITORY,
            useClass: InMemoryGastoRepository
        }
    ]
})
export class GastosModule { }
