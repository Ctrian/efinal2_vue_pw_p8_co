import axios from "axios"

const API_URL = "http://localhost:8080/api/agenda/v1/pacientes"

const obtenerPacientesPorId = async (id) => {
    const resultado = axios.get(`${API_URL}/${id}`).then(resultado => resultado.data);
    return resultado;
}

/* Funciones fachada */
export const obtenerPacientesPorIdFachada = async (id) => {
    return await obtenerPacientesPorId(id);
}

const obtenerPacientesPorCedula = async (cedula) => {
    const resultado = axios.get(`${API_URL}/cedula/${cedula}`).then(resultado => resultado.data);
    return resultado;
}

/* Funciones fachada */
export const obtenerPacientesPorCedulaFachada = async (cedula) => {
    return await obtenerPacientesPorCedula(cedula);
}

const guardarPaciente = async (paciente) => {
    const resultado = axios.post(`${API_URL}`, paciente).then(resultado => resultado.data);
    console.log(resultado);
}

export const guardarPacienteFachada = async (paciente) => {
    return await guardarPaciente(paciente);
}