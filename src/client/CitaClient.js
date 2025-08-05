import axios from "axios"

const URL_API = "http://localhost:8080/api/agenda/v1/citas"

const obtenerTodas = async () => {
    const resultado = axios.get(`${URL_API}`).then(resultado => resultado.data);
    console.log(resultado);
    return resultado;
}

export const obtenerTodasFachada = async () => {
    return await obtenerTodas();
}

const agendar = async (cita) => {
    const resultado = axios.post(`${URL_API}`, cita).then(resultado => resultado.data);
    console.log(resultado);
}

export const agendarFachada = async (cita) => {
    return await agendar(cita);
}