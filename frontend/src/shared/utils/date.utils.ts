export const dateToIso = (fecha: string) => {
    return new Date(fecha).toISOString().split('T')[0]
}

export const formatearFecha = (fecha: string) => {
    const date = new Date(fecha)
    return date.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}