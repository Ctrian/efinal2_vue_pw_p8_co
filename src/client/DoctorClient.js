import axios from "axios"

// URL base de la API
const API_URL = "http://localhost:8080/api/agenda/v1/doctores";

const obtenerDoctoresPorId = async (id) => {
    const resultado = axios.get(`${API_URL}/${id}`).then(resultado => resultado.data);
    return resultado;
}

/* Funciones fachada */
export const obtenerDoctoresPorIdFachada = async (id) => {
    return await obtenerDoctoresPorId(id);
}

const obtenerDoctoresPorCedula = async (cedula) => {
    const resultado = axios.get(`${API_URL}/cedula/${cedula}`).then(resultado => resultado.data);
    return resultado;
}

/* Funciones fachada */
export const obtenerDoctoresPorCedulaFachada = async (cedula) => {
    return await obtenerDoctoresPorCedula(cedula);
}

const guardarDoctor = async (doctor) => {
    const resultado = axios.post(`${API_URL}`, doctor).then(resultado => resultado.data);
    console.log(resultado);
}

/* Funciones fachada */
export const guardarDoctorFachada = async (doctor) => {
    return await guardarDoctor(doctor);
}