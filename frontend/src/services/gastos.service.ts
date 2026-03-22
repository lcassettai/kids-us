import { apiClient } from "./api.client";
import type { GastoResponse, CreateGastoDto, UpdateGastoDto } from "../features/gastos/types/gastos.types";

export const gastosService = {
    getAll(): Promise<GastoResponse[]> {
        return apiClient.get<GastoResponse[]>('/gastos');
    },
    create(dto: CreateGastoDto): Promise<GastoResponse> {
        return apiClient.post<GastoResponse, CreateGastoDto>('/gastos', dto);
    },
    update(id: string, dto: UpdateGastoDto): Promise<GastoResponse> {
        return apiClient.patch<GastoResponse, UpdateGastoDto>(`/gastos/${id}`, dto);
    },
}