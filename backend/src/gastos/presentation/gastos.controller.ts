import { Controller, Post, Get, Patch, Body, Param, HttpCode } from "@nestjs/common";
import { CreateGastoUseCase } from '../aplication/use-cases/create-gasto.use-case';
import { UpdateGastoUseCase } from '../aplication/use-cases/update-gasto.use-case';
import { ListGastosUseCase } from '../aplication/use-cases/list-gasto.use-case';
import { CreateGastoDto } from "../aplication/dtos/create-gasto.dto";
import { UpdateGastoDto } from "../aplication/dtos/update-gasto.dto";
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger'

@ApiTags('gastos')
@Controller('gastos')
export class GastosController {
    constructor(
        private readonly createGastoUseCase: CreateGastoUseCase,
        private readonly updateGastoUseCase: UpdateGastoUseCase,
        private readonly listGastosUseCase: ListGastosUseCase
    ) { }

    @Post()
    @HttpCode(201)
    @ApiOperation({ summary: 'Crear un nuevo gasto' })
    @ApiResponse({ status: 201, description: 'Gasto creado correctamente' })
    @ApiResponse({ status: 400, description: 'Datos de entrada inválidos' })
    crear(@Body() crearGastoDto: CreateGastoDto) {
        return this.createGastoUseCase.execute(crearGastoDto);
    }

    @Get()
    @ApiOperation({ summary: 'Obtener todos los gastos' })
    @ApiResponse({ status: 200, description: 'Lista de gastos' })
    getAll() {
        return this.listGastosUseCase.execute()
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar un gasto existente' })
    @ApiResponse({ status: 200, description: 'Gasto actualizado correctamente' })
    @ApiResponse({ status: 404, description: 'Gasto no encontrado' })
    update(@Param('id') id: string, @Body() updateGastoDto: UpdateGastoDto) {
        return this.updateGastoUseCase.execute(id, updateGastoDto);
    }

}