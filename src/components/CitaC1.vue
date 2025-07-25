<template>
  <div class="container">
    <h1>Cita Component Form</h1>
    <form class="cita-form" action="">
      <label class="cedulaD">Cedula Doctor: </label>
      <input type="text" />

      <label class="separador"></label>

      <label class="cedulaP">Cedula Paciente:</label>
      <input type="text" />

      <label class="separador"></label>

      <label class="fechaCita">Fecha Cita:</label>
      <input type="date" id="fechaCita" name="fechaCita" />
    </form>

    <label class="separador"></label>

    <button class="btnForm">Agendar</button>
  </div>
</template>

<script>
export default {};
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