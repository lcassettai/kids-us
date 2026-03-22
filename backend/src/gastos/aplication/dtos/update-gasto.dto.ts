import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { Categorias } from '../../domain/gasto-categorias.enum';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateGastoDto {
    @ApiProperty({ example: 25.99, description: 'Monto del gasto' })
    @IsOptional({ message: 'El monto debe ser un número con hasta 2 decimales' })
    @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El monto debe ser un número con hasta 2 decimales' })
    @IsPositive({ message: 'El monto debe ser un número positivo' })
    monto?: number;

    @ApiProperty({ example: 'Compras supermercado' })
    @IsOptional({ message: 'La descripción debe ser una cadena de texto' })
    @IsString({ message: 'La descripción debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
    descripcion?: string;

    @ApiProperty({ enum: Categorias, example: Categorias.COMIDA })
    @IsOptional({ message: 'La categoría debe ser una de las categorías válidas' })
    @IsEnum(Categorias, { message: 'La categoría debe ser una de las categorías válidas' })
    categoria?: Categorias;

    @ApiProperty({ example: '2026-03-22' })
    @IsOptional({ message: 'La fecha debe ser una fecha válida' })
    @IsDateString()
    fecha?: string;
}