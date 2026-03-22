import { useEffect, useState } from "react";
import type { GastoResponse, CreateGastoDto, UpdateGastoDto } from "../types/gastos.types";
import { gastosService } from '../../../services/gastos.service';

export function useGastos() {
    const [gastos, setGastos] = useState<GastoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchGastos();
    }, []);

    const fetchGastos = async () => {
        try {
            setLoading(true)
            const gastos = await gastosService.getAll();
            setGastos(gastos);
        } catch (error) {
            handleError(error);
        } finally {
            setLoading(false);
        }
    }

    const createGasto = async (data: CreateGastoDto) => {
        try {
            setLoading(true)
            await gastosService.create(data);
            await fetchGastos();
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    }

    const updateGasto = async (id: string, data: UpdateGastoDto) => {
        try {
            setLoading(true)
            await gastosService.update(id, data);
            await fetchGastos();
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    }

    const handleError = (error: unknown) => {
        if (error instanceof Error) {
            setError(error.message)
        } else {
            setError('Error desconocido')
        }
    }

    return { gastos, loading, error, createGasto, updateGasto }

}