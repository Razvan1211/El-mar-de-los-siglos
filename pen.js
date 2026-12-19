let nav = document.querySelector("#nav");
let cerrar = document.querySelector("#cerrar");
let abrir = document.querySelector("#abrir");
let writelogo = document.querySelector("#writelogo");
let searchbutton = document.querySelector("#searchbutton");
let closebutton = document.querySelector("#closebutton");
let searchexpand = document.querySelector("#searchexpand");
let formvisible = document.querySelector("#formvisible");
let rellenoNav = document.querySelector("#rellenoNav");

let body = document.querySelector("#body");
let sliderrecom = document.querySelector("#sliderrecom");
let timegalrecom = 0;
let pergalrecom = timegalrecom * -100;
let timegalultim = 0;
let pergalultim = timegalultim * -100;
let sliderultimas = document.querySelector(".slider-ultimas");
dataLayer = [];

// let recomInterval; // Variable para almacenar el intervalo de recomendados
// let ultimInterval; // Variable para almacenar el intervalo de últimas


// function startRecomInterval() {
//   recomInterval = setInterval(function () {
//     pergalrecom = timegalrecom * -100;
//     sliderrecom.style.transform = "translateX(" + pergalrecom + "%)";
//     timegalrecom++;
//     if (timegalrecom > 6) {
//       timegalrecom = 0;
//     }
//   }, 4000);
// }

// function startUltimInterval() {
//   ultimInterval = setInterval(function () {
//     pergalultim = timegalultim * -100;
//     sliderultimas.style.transform = "translateX(" + pergalultim + "%)";
//     timegalultim++;
//     if (timegalultim > 6) {
//       timegalultim = 0;
//     }
//   }, 4000);
// }

// startRecomInterval(); // Iniciar el intervalo de recomendados al cargar la página
// startUltimInterval(); // Iniciar el intervalo de últimas al cargar la página



abrir.addEventListener("click", () => {
  nav.classList.add("visible");
  abrir.classList.add("visible");
  cerrar.classList.add("visible");
  writelogo.classList.add("visible");
  // searchbutton.classList.add("visible");

});

cerrar.addEventListener("click", () => {
  nav.classList.remove("visible");
  abrir.classList.remove("visible");
  cerrar.classList.remove("visible");
  writelogo.classList.remove("visible");
  // searchbutton.classList.remove("visible");

});

rellenoNav.addEventListener("click", () => {
  nav.classList.remove("visible");
  abrir.classList.remove("visible");
  cerrar.classList.remove("visible");
  writelogo.classList.remove("visible");
  // searchbutton.classList.remove("visible");

});

// searchbutton.addEventListener("click", () => {
//   searchbutton.classList.add("visible");
//   searchexpand.classList.add("visible");
//   closebutton.classList.add("visible");
//   formvisible.classList.add("visible");
// });

// closebutton.addEventListener("click", () => {
//   searchbutton.classList.remove("visible");
//   searchexpand.classList.remove("visible");
//   closebutton.classList.remove("visible");
//   formvisible.classList.remove("visible");
// });



function goForwardRecom() {
  clearInterval(recomInterval); // Detener el intervalo actual
  if (timegalrecom > 5) {
    timegalrecom = 0;
  } else {
    timegalrecom++;
  }
  pergalrecom = timegalrecom * -100;
  sliderrecom.style.transform = "translateX(" + pergalrecom + "%)";
  startRecomInterval(); // Iniciar el intervalo nuevamente
}

function goBackRecom() {
  clearInterval(recomInterval); // Detener el intervalo actual
  if (timegalrecom < 1) {
    timegalrecom = 6;
  } else {
    timegalrecom--;
  }
  pergalrecom = timegalrecom * -100;
  sliderrecom.style.transform = "translateX(" + pergalrecom + "%)";
  startRecomInterval(); // Iniciar el intervalo nuevamente
}

function goForwardUltim() {
  clearInterval(ultimInterval); // Detener el intervalo actual
  if (timegalultim > 6) {
    timegalultim = 0;
  } else {
    timegalultim++;
  }
  pergalultim = timegalultim * -100;
  sliderultimas.style.transform = "translateX(" + pergalultim + "%)";
  startUltimInterval(); // Iniciar el intervalo nuevamente
}

function goBackUltim() {
  clearInterval(ultimInterval); // Detener el intervalo actual
  if (timegalultim < 1) {
    timegalultim = 6;
  } else {
    timegalultim--;
  }
  pergalultim = timegalultim * -100;
  sliderultimas.style.transform = "translateX(" + pergalultim + "%)";
  startUltimInterval(); // Iniciar el intervalo nuevamente
}