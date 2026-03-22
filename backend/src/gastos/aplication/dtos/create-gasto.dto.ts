import { IsNumber, IsString, IsPositive, IsEnum, IsDateString, IsNotEmpty, Max, MaxLength } from "class-validator";
import { Categorias } from '../../domain/gasto-categorias.enum';
import { ApiProperty } from '@nestjs/swagger'

export class CreateGastoDto {
    @ApiProperty({ example: 25.99, description: 'Monto del gasto' })
    @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El monto debe ser un número con hasta 2 decimales' })
    @IsPositive({ message: 'El monto debe ser un número positivo' })
    monto: number;

    @ApiProperty({ example: 'Compras supermercado' })
    @IsString( { message: 'La descripción debe ser una cadena de texto' })
    @IsNotEmpty( { message: 'La descripción no puede estar vacía' })
    @MaxLength(255, { message: 'La descripción no puede tener más de 255 caracteres' })
    descripcion: string;

    @ApiProperty({ enum: Categorias, example: Categorias.COMIDA })
    @IsEnum(Categorias, { message: 'La categoría debe ser una de las categorías válidas' })
    categoria: Categorias

    @ApiProperty({ example: '2026-03-22' })
    @IsDateString()
    fecha: string

}