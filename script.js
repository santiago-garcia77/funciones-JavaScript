// Mostrar/ocultar el botón al hacer scroll
window.onscroll = function () {
  const btn = document.getElementById("btnVolverArriba");
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Acción del botón
document.getElementById("btnVolverArriba").onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
