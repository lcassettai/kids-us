export const Categorias = {
    COMIDA: 'COMIDA',
    ENTRETENIMIENTO: 'ENTRETENIMIENTO',
    GASTOS: 'GASTOS',
    OTROS: 'OTROS'
} as const

export type Categorias = typeof Categorias[keyof typeof Categorias];

export interface CreateGastoDto { 
    monto:number,
    descripcion:string,
    categoria:Categorias,
    fecha:string
}

export type UpdateGastoDto = Partial<CreateGastoDto>;

export interface GastoResponse {
    id: string
    monto: number
    descripcion: string
    categoria: Categorias
    fecha: string
    fechaCreacion: string
}