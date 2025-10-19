document.getElementById('checkBtn').addEventListener('click', async () => {
  try {
    const response = await fetch('http://localhost:3000/');
    const text = await response.text();
    document.getElementById('result').innerText = `✅ Respuesta del servidor: ${text}`;
  } catch (error) {
    document.getElementById('result').innerText = '❌ Error al conectar con el servidor.';
    console.error('Error de conexión:', error);
  }
});
