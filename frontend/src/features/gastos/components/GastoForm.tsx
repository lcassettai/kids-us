import type { CreateGastoDto, GastoResponse } from "../types/gastos.types"
import React, { useState } from "react";
import { Categorias } from '../types/gastos.types'
import ErrorMessage from "../../../shared/components/ErrorMessage";
import {dateToIso} from '../../../shared/utils/date.utils'
import './GastosForm.css';

interface GastoFormProps {
    gasto: GastoResponse | null
    error: string | null
    onCancel: () => void
    onSubmit: (data: CreateGastoDto) => Promise<void>
}

export default function GastoForm({ gasto, onCancel, onSubmit, error }: GastoFormProps) {
    const [formData, setFormData] = useState({
        monto: gasto?.monto ?? 0,
        descripcion: gasto?.descripcion ?? '',
        categoria: gasto?.categoria ?? '',
        fecha: gasto?.fecha ? dateToIso(gasto.fecha) : ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await onSubmit({
            monto: Number(formData.monto),    // ← conviertes a number aquí
            descripcion: formData.descripcion,
            categoria: formData.categoria as Categorias,
            fecha: formData.fecha
        })
    }

    return (
        <>
            <div className="form-container">
                {error && <ErrorMessage message={error} />}
                <h2>{gasto ? 'Editar gasto' : 'Nuevo gasto'}</h2>
                <form onSubmit={handleSubmit}>

                    <div className="field-group">
                        <label htmlFor="descripcion">Descripcion</label>
                        <input name="descripcion" value={formData.descripcion} onChange={handleChange} />
                    </div>
                    <div className="field-group">
                        <label htmlFor="monto">Monto</label>
                        <input name="monto" type="number" value={formData.monto} onChange={handleChange} />
                    </div>
                    <div className="field-group">
                        <label htmlFor="fecha">Fecha</label>
                        <input name="fecha" type="date" value={formData.fecha} onChange={handleChange} />
                    </div>
                    <div className="field-group">
                        <label htmlFor="Categoria">Categoria</label>
                        <select
                        name="categoria"
                        value={formData.categoria}
                        onChange={handleChange}
                    >
                        <option value="">Selecciona una categoría</option>
                        {Object.values(Categorias).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    </div>

                    <div className="form-actions">
                        <button type="submit">Guardar</button>
                        <button type="button" onClick={onCancel}>Cancelar</button>
                    </div>
                </form>
            </div>
            
        </>
    )
}