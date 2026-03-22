import {Gasto} from './gasto.entity';
export const GASTO_REPOSITORY = 'IGastoRepository'

export interface IGastoRepository{
    findAll():Gasto[];
    findById(id:string):Gasto | undefined;
    save(gasto:Gasto):Gasto;
    update(gasto:Gasto):Gasto;
}