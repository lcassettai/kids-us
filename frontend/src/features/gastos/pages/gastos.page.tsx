import GastosList from "../components/GastosList";
import { useGastos } from '../hooks/useGastos';
import { useState } from 'react';
import type { CreateGastoDto, GastoResponse } from "../types/gastos.types";
import GastoForm from "../components/GastoForm";

export default function GastosPage() {
    const { gastos, loading, error, createGasto, updateGasto } = useGastos()
    const [vista, setVista] = useState<null | 'nuevo' | GastoResponse>(null)
    const [formError, setFormError] = useState<string | null>(null)

    const handleSubmit = async (data: CreateGastoDto) => {
        try {
            if (vista === 'nuevo') {
                await createGasto(data)
            } else {
                await updateGasto((vista as GastoResponse).id, data)
            }
            setFormError(null)
            setVista(null)
        } catch (error) {
            if (error instanceof Error) {
                setFormError(error.message)
            }
        }
    }

    return <>
        {vista === null && (
            <GastosList
                gastos={gastos}
                loading={loading}
                error={error}
                onEdit={(gasto) => setVista(gasto)}
                onNuevo={() => setVista('nuevo')}
            />
        )}

        {vista !== null && (
            <GastoForm
                gasto={vista === 'nuevo' ? null : vista}
                onCancel={() => { setVista(null); setFormError(null) }}
                onSubmit={handleSubmit}
                error={formError}
            />
        )}
    </>
}