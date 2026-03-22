import { Injectable } from "@nestjs/common";
import { IGastoRepository } from "../domain/gasto.repository.interface";
import { Gasto } from "../domain/gasto.entity";
@Injectable()
export class InMemoryGastoRepository implements IGastoRepository {
    private readonly gastos: Gasto[] = [];

    findAll(): Gasto[] {
        return this.gastos;
    }

    findById(id: string): Gasto | undefined {
        return this.gastos.find(g => g.id === id) 
    }

    save(gasto: Gasto): Gasto {
        this.gastos.push(gasto);

        return gasto;
    }

    update(gasto: Gasto): Gasto {
        const index = this.gastos.findIndex(g => g.id === gasto.id)
        this.gastos[index] = gasto
        return gasto
    }
}