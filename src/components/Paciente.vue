<template>
  <div class="paciente-container">
    <h1>Paciente Component</h1>
    <p>Agregar un nuevo Paciente</p>

    <form class="doctor-form" @submit.prevent="guardarPaciente">
      <label for="cedula">Cedula:</label>
      <input
        type="text"
        id="cedula"
        name="cedula"
        v-model="paciente.cedula"
        required
      />

      <label class="separador"></label>

      <label for="nombre">Nombre:</label>
      <input
        type="text"
        id="nombre"
        name="nombre"
        v-model="paciente.nombre"
        required
      />

      <label class="separador"></label>

      <label for="apellido">Apellido:</label>
      <input
        type="text"
        id="apellido"
        name="apellido"
        v-model="paciente.apellido"
        required
      />

      <label class="separador"></label>

      <label for="fechaNacimiento" class="fecha">Fecha de Nacimiento:</label>
      <input
        type="date"
        id="fechaNacimiento"
        name="fechaNacimiento"
        v-model="paciente.fechaNacimiento"
        required
      />

      {{ mensaje }}

      <label class="separador"></label>

      <button class="btnDoctor" type="submit">Guardar</button>
    </form>
  </div>
</template>

<script>
import { guardarPacienteFachada } from "@/client/PacienteClient";

export default {
  name: "Paciente",
  data() {
    return {
      paciente: {
        cedula: "",
        nombre: "",
        apellido: "",
        fechaNacimiento: "",
      },
      mensaje: "",
    };
  },
  methods: {
    async guardarPaciente() {
      try {
        const resultado = await guardarPacienteFachada(this.paciente);
        this.mensaje = "Paciente agregado exitosamente";
        this.paciente = {
          cedula: "",
          nombre: "",
          apellido: "",
          fechaNacimiento: "",
        };
      } catch (error) {
        this.mensaje = "Error al guardar el Paciente";
        console.error(error);
      }
    },
  },
};
</script>

<style>
.paciente-container {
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

.fecha {
  padding-right: 120px;
  display: flex;
  align-items: flex-start;
}
</style>
