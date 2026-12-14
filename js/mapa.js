let options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0
};

if(navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    success,
    error,
    options
  );
}else{
  alert("Los servicios de geolocalización no están disponibles en este navegador.");
}

function success(position){
  let latitude = position.coords.latitude;
  let longitude = position.coords.longitude;

  let mapa = L.map('mapa',{
    center: [latitude, longitude],
    zoom: 13
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(mapa);

  // Calcular la ruta

  let control = L.Routing.control({
    waypoints:[
      L.latLng(latitude, longitude),
      L.latLng(43.2630, -2.9350)
    ],
    language: 'es',
    routeWhileDragging: true
  }).addTo(mapa);
}

  function error(err){
    let mapa = L.map('mapa',{
      center: [43.2630, -2.9350],
      zoom: 13
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(mapa);
    L.marker([43.2630, -2.9350]).addTo(mapa).bindPopup('Sabor & Sal Catering').openPopup();
  }