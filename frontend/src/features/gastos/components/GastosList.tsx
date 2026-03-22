import type { GastoResponse } from '../types/gastos.types';
import LoadingSpinner from '../../../shared/components/LoadingSpinner';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import {formatearFecha} from '../../../shared/utils/date.utils'
import './GastosList.css';

interface GastosListProps {
    gastos: GastoResponse[],
    loading: boolean,
    error: string | null,
    onEdit: (gasto: GastoResponse) => void,
    onNuevo: () => void  
}

export default function GastosList({ gastos, loading, error,onEdit,onNuevo }: GastosListProps) {
    return (
        <div className="container">
            <h1>Mis gastos</h1>

            {loading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            <button className="btn-nuevo" onClick={onNuevo}>
                Nuevo gasto
            </button>
            <table>
                <thead>
                    <tr>
                        <th>Descripcion</th>
                        <th>Categoria</th>
                        <th>Monto</th>
                        <th>Fecha</th>
                        <th>Editar</th>
                    </tr>
                </thead>
                <tbody>
                    {gastos.map(gasto => (
                        <tr key={gasto.id}>
                            <td>{gasto.descripcion}</td>
                            <td>{gasto.categoria}</td>
                            <td>{gasto.monto}</td>
                            <td>{formatearFecha(gasto.fecha)}</td>
                            <td><button className="btn-edit"onClick={() => onEdit(gasto)}>Editar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {gastos.length === 0 && !loading && <p>No hay gastos</p>}
        </div>
    )
}