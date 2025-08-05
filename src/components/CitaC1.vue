<template>
  <div class="container">
    <h1>Cita Component Form</h1>
    <form class="cita-form" @submit.prevent="agendarCita">
      <label class="cedulaD">Cedula Doctor: </label>
      <input
        v-model="cita.cedulaDoctor"
        type="text"
        @blur="verificarDoctor"
        required
      />
      <p v-if="!doctorDisponible" style="color: red">Doctor no disponible</p>

      <label class="separador"></label>

      <label class="cedulaP">Cedula Paciente:</label>
      <input
        v-model="cita.cedulaPaciente"
        type="text"
        @blur="verificarPaciente"
        required
      />
      <p v-if="!pacienteDisponible" style="color: red">
        Paciente no disponible
      </p>

      <label class="separador"></label>

      <label class="fechaCita">Fecha Cita:</label>
      <input
        type="date"
        id="fechaCita"
        name="fechaCita"
        v-model="cita.fechaCita"
        required
      />

      <label class="separador"></label>

      {{ mensaje }}

      <button class="btnForm" type="submit">Agendar</button>
    </form>
  </div>
</template>

<script>
import { agendarFachada } from "@/client/CitaClient.js";
import { obtenerPacientesPorCedulaFachada } from "@/client/PacienteClient.js";
import { obtenerDoctoresPorCedulaFachada } from "@/client/DoctorClient";

export default {
  name: "CitaC1",
  data() {
    return {
      cita: {
        cedulaDoctor: "",
        cedulaPaciente: "",
        fechaCita: "",
      },
      mensaje: "",
      doctorDisponible: true,
      pacienteDisponible: true,
    };
  },
  methods: {
    async verificarDoctor() {
      if (!this.cita.cedulaDoctor) {
        this.doctorDisponible = false;
        return;
      }
      try {
        await obtenerDoctoresPorCedulaFachada(this.cita.cedulaDoctor);
        this.doctorDisponible = true;
      } catch (error) {
        this.doctorDisponible = false;
      }
    },
    async verificarPaciente() {
      if (!this.cita.cedulaPaciente) {
        this.pacienteDisponible = false;
        return;
      }
      try {
        await obtenerPacientesPorCedulaFachada(this.cita.cedulaPaciente);
        this.pacienteDisponible = true;
      } catch (error) {
        this.pacienteDisponible = false;
      }
    },
    async agendarCita() {
      if (!this.doctorDisponible || !this.pacienteDisponible) {
        this.mensaje =
          "No se puede agendar la cita: verifique al doctor o paciente";
        return;
      }
      try {
        const resultado = await agendarFachada(this.cita);
        this.mensaje = "Cita agendada correctamente";

        this.cita = {
          cedulaDoctor: "",
          cedulaPaciente: "",
          fechaCita: "",
        };
        this.doctorDisponible = true;
        this.pacienteDisponible = true;
      } catch (error) {
        console.error("Error al agendar cita:", error);
        this.mensaje = error.response?.data?.message || "Error al agendar cita";
      }
    },
  },
};
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cita-form {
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

.btnForm {
  width: 100px;
  height: 30px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.btnForm:hover {
  background-color: #45a049;
}

.fechaCita {
  padding-right: 180px;
  display: flex;
  align-items: flex-start;
}
.cedulaD {
  padding-right: 180px;
  display: flex;
  align-items: flex-start;
}
.cedulaP {
  padding-right: 170px;
  display: flex;
  align-items: flex-start;
}
</style>
