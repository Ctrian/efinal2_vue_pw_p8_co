import axios from "axios"

const obtenerDoctoresPorId = async (id) => {
    let resultado = axios.get().then(resultado => resultado.data);
    return resultado;
}

/* Funciones fachada */
export const obtenerDoctoresPorIdFachada = async (id) => {
    return await obtenerDoctoresPorId(id);
}