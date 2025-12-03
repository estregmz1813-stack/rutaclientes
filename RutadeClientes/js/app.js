var mapa = L.map('map').setView([25.6866, -100.3161], 10);


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 19
}).addTo(mapa);


let seleccionados = [];
let puntos = [];
let lineas;


const ubicaciones = {
"Daniel Herrera": [25.80, -100.35],
"Fernanda López": [25.70, -100.28],
"Roberto Salinas": [25.63, -100.15]
};


function agregarRuta(nombre) {
seleccionados.push(nombre);
actualizarLista();


let punto = ubicaciones[nombre];
puntos.push(punto);


L.marker(punto).addTo(mapa).bindPopup(nombre);
dibujarRuta();
}


function actualizarLista() {
let lista = document.getElementById("lista-seleccionados");
lista.innerHTML = "";
seleccionados.forEach(c => {
let li = document.createElement("li");
li.textContent = c;
lista.appendChild(li);
});
}


function dibujarRuta() {
if (lineas) mapa.removeLayer(lineas);
if (puntos.length > 1) {
lineas = L.polyline(puntos, {color: 'purple'}).addTo(mapa);
calcularDistancia();
}
}


function calcularDistancia() {
let total = 0;
for (let i = 0; i < puntos.length - 1; i++) {
total += mapa.distance(puntos[i], puntos[i+1]) / 1000;
}
document.getElementById("distancia").textContent = "Distancia total: " + total.toFixed(2) + " km";
}


function limpiarRuta() {
seleccionados = [];
puntos = [];
actualizarLista();
document.getElementById("distancia").textContent = "Distancia total: 0 km";
mapa.eachLayer(layer => {
if (layer instanceof L.Marker || layer instanceof L.Polyline) mapa.removeLayer(layer);
});
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19}).addTo(mapa);
}