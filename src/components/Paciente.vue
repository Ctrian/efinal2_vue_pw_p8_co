<template>
  <div class="paciente-container">
    <h1>Paciente Component</h1>
    <p>This is the Paciente component.</p>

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

      <label for="fechaNacimiento" class="fecha">Fecha de Nacimiento:</label>
      <input type="date" id="fechaNacimiento" name="fechaNacimiento" />
    </form>

    <label class="separador"></label>

    <button class="btnDoctor">Guardar</button>
  </div>
</template>

<script>
export default {};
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