import { ActualizarGastoData } from './actualizar-gasto-data.interface';
import {Categorias} from './gasto-categorias.enum';



export class Gasto {
    private readonly _id: string;
    private _monto: number;
    private _descripcion: string;
    private _categoria: Categorias;
    private _fecha: Date;
    private readonly _fechaCreacion: Date;

    constructor(
        id: string, monto: number, descripcion: string, categoria: Categorias, fecha: Date) {
        this._id = id;
        this._monto = monto;
        this._descripcion = descripcion;
        this._categoria = categoria;
        this._fecha = fecha;
        this._fechaCreacion = new Date();
    }

    get id(): string {
        return this._id;
    }

    get monto():number{
        return this._monto
    }

    get descripcion():string{
        return this._descripcion
    }

    get categoria():Categorias{
        return this._categoria
    }

    get fecha():Date{
        return this._fecha;
    }

    get fechaCreacion():Date{
        return this._fechaCreacion
    }

    update(gasto:ActualizarGastoData){
        if(gasto.monto !== undefined && gasto.monto <= 0){
            throw new Error('El monto debe ser mayor a cero') 
        }

        if(gasto.descripcion !== undefined && gasto.descripcion.trim().length === 0){
            throw new Error('La descripcion no puede estar vacia');
        }

        this._monto = gasto.monto !== undefined ? gasto.monto : this._monto;
        this._descripcion = gasto.descripcion !== undefined ? gasto.descripcion:  this._descripcion;
        this._categoria = gasto.categoria !== undefined ? gasto.categoria : this._categoria;
        this._fecha = gasto.fecha !== undefined ? gasto.fecha : this._fecha;
    }
}

