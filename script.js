window.addEventListener("scroll", function(){

const elementos = document.querySelectorAll(".animar");

elementos.forEach(function(elemento){

const posicion = elemento.getBoundingClientRect().top;
const alturaPantalla = window.innerHeight;

if(posicion < alturaPantalla - 100){
elemento.classList.add("visible");
}

});

});