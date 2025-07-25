<template>
  <div class="doctor-container">
    <h1>Doctor Component</h1>
    <p>This is the Doctor component.</p>

    <form class="doctor-form" action="">
      <label for="cedula">Cedula:</label>
      <input type="text" id="cedula" name="cedula" />

      <label class="separador"></label>

      <label for="nombre">Nombre:</label>
      <input type="text" id="nombre" name="nombre" />

      <label class="separador"></label>

      <label for="apellido">Apellido:</label>
      <input type="text" id="apellido" name="apellido" />

      <label class="separador"></label>

      <label for="genero">Genero:</label>
      <select id="genero" name="genero">
        <option value="Hombre">Masculino</option>
        <option value="Mujer">Femenino</option>
      </select>
    </form>

    <label class="separador"></label>

    <button class="btnDoctor">Guardar</button>
  </div>
</template>

<script>
import { obtenerDoctoresPorIdFachada } from "@/client/DoctorClient.js";

export default {};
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