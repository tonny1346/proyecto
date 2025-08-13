// Elementos
const modal = document.getElementById("registroModal");
const abrirRegistro = document.getElementById("abrirRegistro");
const cerrarModal = document.querySelector(".close");
const message = document.getElementById("message");
const bienvenida = document.getElementById("bienvenida");
const loginBox = document.getElementById("loginBox");

// Abrir modal
abrirRegistro.onclick = (e) => {
  e.preventDefault();
  modal.style.display = "block";
};
// Cerrar modal
cerrarModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

// Mostrar mensajes
function showMessage(text, success = true) {
  message.textContent = text;
  message.style.background = success ? "#d4edda" : "#f8d7da";
  message.style.color = success ? "#155724" : "#721c24";
  message.style.display = "block";
  setTimeout(() => message.style.display = "none", 3000);
}

// Registro
document.getElementById("btnRegistrar").onclick = () => {
  const nombre = document.getElementById("regNombre").value.trim();
  const apellido = document.getElementById("regApellido").value.trim();
  const cedula = document.getElementById("regCedula").value.trim();
  const celular = document.getElementById("regCelular").value.trim();
  const nacimiento = document.getElementById("regNacimiento").value.trim();
  const correo = document.getElementById("regCorreo").value.trim();
  const pass = document.getElementById("regContrasena").value.trim();
  const pass2 = document.getElementById("regConfirmar").value.trim();

  if (!nombre || !apellido || !cedula || !celular || !nacimiento || !correo || !pass || !pass2) {
    showMessage("Todos los campos son obligatorios", false);
    return;
  }
  if (!/\S+@\S+\.\S+/.test(correo)) {
    showMessage("Correo inválido", false);
    return;
  }
  if (pass !== pass2) {
    showMessage("Las contraseñas no coinciden", false);
    return;
  }

  localStorage.setItem("usuario", nombre);
  localStorage.setItem("password", pass);

  showMessage("Registro exitoso");
  modal.style.display = "none";
};

// Login con cierre de sesión
document.getElementById("btnLogin").onclick = () => {
  const userLogin = document.getElementById("loginUsuario").value.trim();
  const passLogin = document.getElementById("loginContrasena").value.trim();

  const usuario = localStorage.getItem("usuario");
  const password = localStorage.getItem("password");

  if (userLogin === usuario && passLogin === password) {
    sessionStorage.setItem("usuarioActivo", usuario);
    mostrarBienvenida(usuario);
  } else {
    showMessage("Usuario o contraseña incorrectos", false);
  }
};

// Función para mostrar bienvenida y botón de cerrar sesión en la esquina superior derecha
function mostrarBienvenida(usuario) {
  bienvenida.innerHTML = `
    <div style="position: fixed; top: 10px; right: 10px;">
      <button id="btnCerrarSesion" style="
        background: #ff4d4d;
        color: white;
        border: none;
        padding: 8px 14px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
      ">Cerrar sesión</button>
    </div>
    <h1 style="text-align:center; margin-top: 50px;">Bienvenido, ${usuario}</h1>
  `;
  bienvenida.style.display = "block";
  loginBox.style.display = "none";

  document.getElementById("btnCerrarSesion").onclick = () => {
    sessionStorage.removeItem("usuarioActivo");
    bienvenida.innerHTML = "";
    bienvenida.style.display = "none";
    loginBox.style.display = "block";
  };
}

// Mantener sesión si está activa
window.onload = () => {
  let usuarioActivo = sessionStorage.getItem("usuarioActivo");
  if (usuarioActivo) {
    mostrarBienvenida(usuarioActivo);
  }
};
