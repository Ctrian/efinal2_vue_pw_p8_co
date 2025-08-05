<template>
  <div class="container-lista">
    <h1>Agenda de Citas</h1>

    <table v-if="citas.length">
      <thead>
        <tr>
          <th>Cédula Doctor</th>
          <th>Cédula Paciente</th>
          <th>Fecha</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(cita, index) in citas" :key="index">
          <td>{{ cita.cedulaDoctor }}</td>
          <td>{{ cita.cedulaPaciente }}</td>
          <td>{{ cita.fechaCita }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { obtenerTodasFachada } from "@/client/CitaClient.js";

export default {
  name: "CitaC2",
  data() {
    return {
      citas: [],
    };
  },
  async mounted() {
    try {
      this.citas = await obtenerTodasFachada();
    } catch (error) {
      console.error("Error al obtener las citas", error);
    }
  },
};
</script>

<style></style>
