import axios from "axios"

// URL base de la API
const API_URL = "http://localhost:8080/api/doctor"; 

const obtenerDoctoresPorId = async (id) => {
    let resultado = axios.get().then(resultado => resultado.data);
    return resultado;
}

/* Funciones fachada */
export const obtenerDoctoresPorIdFachada = async (id) => {
    return await obtenerDoctoresPorId(id);
}