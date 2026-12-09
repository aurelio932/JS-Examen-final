// Carga de noticias desde un archivo JSON externo
const cont = document.getElementById('noticias');

if (cont) {
  fetch('data/noticias.json')
    .then(respuesta => respuesta.json())
    .then(noticias => {
      cont.innerHTML = ''; // quitamos el mensaje "Cargando noticias..."
      for (const n of noticias) {
        cont.innerHTML += `
          <article class="noticia">
            <h3>${n.titulo}</h3>
            <p><small>${n.fecha}</small></p>
            <p>${n.texto}</p>
          </article>`;
      }
    })
    .catch(() => {
      cont.textContent = 'No se pudieron cargar las noticias.';
    });
}


// Colocamos ventana para mostrar los menús de catering y que el usuario pueda verlos sin salir de la página
const menus = {
  coctel: {
    titulo: 'Cóctel de bienvenida',
    img: 'galeria/canape1.jpg', alt: 'Canapés variados',
    platos: ['Canapés fríos y calientes variados', 'Brochetas de verduras a la parrilla',
             'Mini croquetas caseras de jamón y bacalao', 'Tartaletas de fruta fresca',
             'Vino, cerveza, refrescos y agua'],
    precio: 'Desde 300 €'
  },
  brunch: {
    titulo: 'Brunch de empresa',
    img: 'galeria/brunch.jpg', alt: 'Brunch de empresa',
    platos: ['Bollería artesana y pan recién hecho', 'Tostas saladas y mini sándwiches',
             'Huevos revueltos y tortilla de patata', 'Fruta de temporada y yogur con granola',
             'Café, té y zumos naturales'],
    precio: 'Desde 250 €'
  },
  banquete: {
    titulo: 'Banquete completo',
    img: 'galeria/mesa.jpg', alt: 'Mesa de banquete',
    platos: ['Entrante: ensalada templada de temporada', 'Primero: crema de verduras o pasta fresca',
             'Segundo: carne o pescado a elegir', 'Postre: pastel o tartaletas artesanas',
             'Opciones veganas y sin gluten'],
    precio: 'Desde 600 €'
  }
};

const ventanaMenu = document.getElementById('menu');

if (ventanaMenu) {
  
  // Al pulsar el boton de menu se abre la ventana con los elementos del menú correspondiente asi como el enlace al formulario de presupuesto con el servicio ya elegido
  document.querySelectorAll('.ver-menu').forEach((boton) => {
    boton.addEventListener('click', () => {
      const m = menus[boton.dataset.menu];
      document.getElementById('menu-img').src = m.img;
      document.getElementById('menu-img').alt = m.alt;
      document.getElementById('menu-titulo').textContent = m.titulo;
      document.getElementById('menu-platos').innerHTML = m.platos.map(p => `<li>${p}</li>`).join('');
      document.getElementById('menu-precio').textContent = m.precio;
      
      ventanaMenu.showModal();
    });
  });

  document.getElementById('menu-cerrar').onclick = () => ventanaMenu.close();

  // Cerrar también al pulsar fuera de la ventana (en el fondo oscuro)
  ventanaMenu.addEventListener('click', (e) => {
    const r = ventanaMenu.getBoundingClientRect();
    const fuera = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (fuera) ventanaMenu.close();
  });
}
