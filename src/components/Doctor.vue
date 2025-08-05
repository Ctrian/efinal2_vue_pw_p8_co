<template>
  <div class="doctor-container">
    <h1>Doctor Component</h1>
    <p>Agregar un nuevo Doctor</p>

    <form class="doctor-form" @submit.prevent="guardarDoctor">
      <label for="cedula">Cedula:</label>
      <input
        type="text"
        id="cedula"
        name="cedula"
        v-model="doctor.cedula"
        required
      />

      <label class="separador"></label>

      <label for="nombre">Nombre:</label>
      <input
        type="text"
        id="nombre"
        name="nombre"
        v-model="doctor.nombre"
        required
      />

      <label class="separador"></label>

      <label for="apellido">Apellido:</label>
      <input
        type="text"
        id="apellido"
        name="apellido"
        v-model="doctor.apellido"
        required
      />

      <label class="separador"></label>

      <label for="genero">Genero:</label>
      <select id="genero" name="genero" v-model="doctor.genero" required>
        <option value="Hombre">Masculino</option>
        <option value="Mujer">Femenino</option>
      </select>

      <label class="separador"></label>

      {{ mensaje }}

      <button class="btnDoctor" type="submit">Guardar</button>
    </form>
  </div>
</template>

<script>
import { guardarDoctorFachada } from "@/client/DoctorClient.js";

export default {
  name: "Doctor",
  data() {
    return {
      doctor: {
        cedula: "",
        nombre: "",
        apellido: "",
        genero: "",
      },
      mensaje: "",
    };
  },
  methods: {
    async guardarDoctor() {
      try {
        const resultado = await guardarDoctorFachada(this.doctor);
        this.mensaje = "Doctor agregado exitosamente";
        this.doctor = {
          cedula: "",
          nombre: "",
          apellido: "",
          genero: "",
        };
      } catch (error) {
        this.mensaje = "Error al guardar al Doctor";
        console.error(error);
      }
    },
  },
};
</script>

<style>
.doctor-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.doctor-form {
  flex-direction: column;
  width: 300px;
  box-sizing: border-box;
  display: flex;
}

label {
  padding-right: 250px;
}

.separador {
  padding: 10px;
}

.btnDoctor {
  width: 100px;
  height: 30px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.btnDoctor:hover {
  background-color: #45a049;
}
</style>
