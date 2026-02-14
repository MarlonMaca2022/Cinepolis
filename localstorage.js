// Variables Globales

let USUARIOS={
    admin: "admin123",
    usuario:"1234",
    demo:"demo"
};

let usuarioActual = null;
let peliculasGlobales =[]
let peliculaEndiccion = null;

// Funciones

document.addEventListener("DOMContentLoaded", ()=> {
    inicializarApp();
    eventos();
});


function inicializarApp() {
    // Verificar si hay un usuario logueado en el localStorage
    const userLogged = localStorage.getItem("usuarioLogueado");
    if (userLogged) {
        usuarioActual = JSON.parse(userLogged);
        document.querySelector(".userLogged").textContent = usuarioActual;
        mostrarDashboard();
    }

    if (!localStorage.getItem("pelicula")) {
        cargarDatosEjemplo();
    }
}

function login(e){
    e.preventDefault();
    const user = document.getElementById("inputUser").value;
    const password = document.getElementById("inputPassword").value;

    if (USUARIOS[user] && USUARIOS[user] === password) {
        usuarioActual = user;
        localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioActual));
        mostrarDashboard();
        document.getElementById("loginForm").reset();
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}

function mostrarDashboard() {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("btnLogin").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    document.getElementById("btnLogout").style.display = "block";
    document.getElementById("btnAgregar").style.display = "block";

    cargarPeliculas();
}

function mostrarLogin() {
    document.getElementById("loginSection").style.display = "flex";
    document.getElementById("btnLogin").style.display = "block";
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("btnLogout").style.display = "none";
}

function eventos() {
   // document.getElementById("btnLogin").addEventListener("click", login);
    document.getElementById("btnLogout").addEventListener("click", logout);
    document.getElementById("formLogin").addEventListener("submit", login);
    document.getElementById("formRegistro").addEventListener("submit", register);
    document.getElementById("btnGuardarPelicula").addEventListener("click", guardarPelicula);
    document.getElementById("inputBuscar").addEventListener("keyup", aplicarFiltros);
    document.getElementById("selectGenero").addEventListener("change", aplicarFiltros);
}

function logout() {
    let confirmar = confirm("¿Desea cerrar sesión?");
    if (confirmar){
        localStorage.removeItem("usuarioLogueado");
        usuarioActual = null;
        mostrarLogin();
        document.getElementById("loginForm").reset();
    }
    
}

function register(e){
    e.preventDefault();
    const nombre = document.getElementById("inputNombre").value.trim();
    const email = document.getElementById("inputEmail").value.trim();
    const username = document.getElementById("inputUserReg").value.trim();
    const password = document.getElementById("inputPasswordReg").value.trim();
    const confirmPassword = document.getElementById("inputConfirmPassword").value.trim();

    if (!nombre || !email || !username || !password || !confirmPassword) {
        alert("Por favor, complete todos los campos.");
        return;
    } else if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden.");
        return;
    } else if (USUARIOS[username]) {
        alert("El nombre de usuario ya existe.");
        return;
    } else {
        USUARIOS[username] = password;
        let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
        usuariosRegistrados[username] = password;
        localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));
        alert("Usuario registrado exitosamente. 🍿");
        document.getElementById("formRegistro").reset();
        document.getElementById("login-tab").click();
    }
}

function cargarDatosEjemplo(){
    let peliculasEjemplo = [
        {
            id: 1,
            titulo: "Agentes del destino",
            genero: "Ciencia Ficción",
            director: "George Nolfi",
            ano: 2011,
            calificacion: 8.5,
            sinopsis: "Un joven descubre que es un agente del destino y debe detener a un terrorista que planea destruir el mundo.",
            poster: "https://m.media-amazon.com/images/S/pv-target-images/38b33a6381c578589ebd46e6635c3a5698768bbe3098f00d8f911e3db10c9d1e.jpg"
        },
        {
            id: 2,
            titulo: "¿Conoces a Joe Black?",
            genero: "Drama",
            director: "Martin Brest",
            ano: 1998,
            calificacion: 9.2,
            sinopsis: "La muerte toma la forma de un joven para experimentar la vida humana y se enamora de una mujer.",
            poster: "https://images.justwatch.com/poster/327330607/s718/conoces-a-joe-black.jpg"
        },
        {
            id: 3,
            titulo: "Kimetsu no Yaiba",
            genero: "Aventura",
            director: "Haruo Sotozaki",
            ano: 2025,
            calificacion: 9.1,
            sinopsis: "Un joven se convierte en un cazador de demonios para vengar a su hermana.",
            poster: "https://pbs.twimg.com/media/G0nIQO7XoAAmTwt.jpg"
        },
        {
            id: 4,
            titulo:"El justiciero",
            genero: "Acción",
            director: "Antoine Fuqua",
            ano: 2014,
            calificacion: 7.8,
            sinopsis: "Un ex agente de la CIA se convierte en un vigilante para proteger a su vecina de una pandilla criminal.",
            poster: "https://www.sonypictures.com.co/sites/colombia/files/2023-05/The%20equalizer%201400x2100.jpg"

        },
        {
            id: 5,
            titulo:"Bastardos sin gloria",
            genero: "Acción",
            director: "Quentin Tarantino",
            ano: 2009,
            calificacion: 9.5,
            sinopsis: "Un grupo de soldados aliados se enfrenta a un grupo de nazis en una misión peligrosa.",
            poster: "https://m.media-amazon.com/images/M/MV5BMmIzYzZhM2QtZTY5Zi00MGNhLTg3YjgtNzkxOWEyNGE4NzFlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
        },
        {
            id: 6,
            titulo:"Interstellar",
            genero: "Ciencia Ficción",
            director: "Christopher Nolan",
            ano: 2014,
            calificacion: 9.3,
            sinopsis: "Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
            poster: "https://medienjournal-blog.de/wp-content/uploads/2015/10/interstellar-cover.jpg"
        }
    ];
    localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));
}

function cargarPeliculas() {
    let peliculas = JSON.parse(localStorage.getItem("peliculas"));
    peliculasGlobales = peliculas ? peliculas : [];

    renderizarGrid(peliculasGlobales);
    renderizarSlider();
}

function renderizarGrid(pelis) {
    let grid =  document.getElementById("gridPeliculas");
    let sinResultados =  document.getElementById("sinResultados");

    grid.innerHTML = pelis.map(p => 
        `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <div class="movie-card">
                <img src="${p.poster}" class="movie-image" onerror="this.src='https://via.placeholder.com/300x450?text=Poster+No+Disponible';" alt="${p.titulo}">
                <div class="movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class="movie-genero">${p.genero}</span>
                    <div class="movie-meta"><strong>Año:</strong> ${p.ano} - <strong>Director:</strong> ${p.director}</div>
                    <div class="movie-rating">⭐ ${p.calificacion}/10 </div>
                    <div class="movie-sinopsis">${p.sinopsis}</div>
                    <div class="movie-actions">
                        <button class="btn btn-info" onclick="verDetalles(${p.id})">Ver detalles</button>
                        <button class="btn btn-warning" onclick="editarPelicula(${p.id})">Editar</button>
                        <button class="btn btn-danger" onclick="eliminarPelicula(${p.id})">Eliminar</button>
                    </div>
                </div>
            </div>
        </div>    
        `
    ).join("");
}

// Funciones de búsqueda y filtrado

function aplicarFiltros() {
    const busqueda = document.getElementById("inputBuscar").value.toLowerCase();
    const genero = document.getElementById("selectGenero").value;

    let peliculasFiltradas = peliculasGlobales.filter(p => {
        // Filtro por búsqueda en título
        const coincideBusqueda = p.titulo.toLowerCase().includes(busqueda) || 
                                 p.director.toLowerCase().includes(busqueda);
        
        // Filtro por género
        const coincideGenero = genero === "" || p.genero === genero;
        
        return coincideBusqueda && coincideGenero;
    });

    renderizarGrid(peliculasFiltradas);
}

// Agregar o editar película

function guardarPelicula() {
    const titulo = document.getElementById("inputTitulo").value.trim();
    const genero = document.getElementById("inputGenero").value.trim();
    const director = document.getElementById("inputDirector").value.trim();
    const ano = parseInt(document.getElementById("inputAno").value.trim());
    const calificacion = parseFloat(document.getElementById("inputCalificacion").value.trim());
    const sinopsis = document.getElementById("inputDescripcion").value.trim();
    const poster = document.getElementById("inputImagen").value.trim();

    if (peliculaEndiccion){
       let index = peliculasGlobales.findIndex(p => p.id === peliculaEndiccion.id);
       if (index !== -1) {
            peliculasGlobales[index] = {
                ...peliculasGlobales[index],
                titulo,
                genero,
                director,
                ano,
                calificacion,
                sinopsis,
                poster
            };
            alert("Película editada exitosamente. 🍿📽️");
        }
    }else{
        let nuevaPelicula = {
            id: Date.now(),
            titulo,
            genero,
            director,
            ano,
            calificacion,
            sinopsis,
            poster
        };
        /*
        let peliculas = JSON.parse(localStorage.getItem("peliculas")) || [];
        peliculas.push(nuevaPelicula);
        localStorage.setItem("peliculas", JSON.stringify(peliculas));
        alert("Película guardada exitosamente.");
        document.getElementById("formPelicula").reset();
        cargarPeliculas();
            */

        peliculasGlobales.unshift(nuevaPelicula);
        alert("Película guardada exitosamente. 🍿🍿");
    }

    localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
    peliculaEndiccion = null;
    document.getElementById("formPelicula").reset();
        
    // Cerrar el modal después de guardar
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalPelicula'));
    modal.hide();
        
    cargarPeliculas();
}

function editarPelicula(id) {
    let movie = peliculasGlobales.find(p => p.id === id);
    if (movie) {
        peliculaEndiccion = movie;
        document.getElementById("inputTitulo").value = movie.titulo;
        document.getElementById("inputGenero").value = movie.genero;
        document.getElementById("inputDirector").value = movie.director;
        document.getElementById("inputAno").value = movie.ano;
        document.getElementById("inputCalificacion").value = movie.calificacion;
        document.getElementById("inputDescripcion").value = movie.sinopsis;
        document.getElementById("inputImagen").value = movie.poster;
        document.getElementById("modalTitulo").textContent = "Editar Película";

        const modal = new bootstrap.Modal(document.getElementById('modalPelicula'));
        modal.show();
    }
}

function eliminarPelicula(id) {
    let confirmar = confirm("¿Desea eliminar esta película?");
    if (confirmar){
        peliculasGlobales = peliculasGlobales.filter(p => p.id !== id);
        localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
        cargarPeliculas();
        alert("Película eliminada exitosamente. 💀");
    }

}

function verDetalles(id) {
    let movie = peliculasGlobales.find(p => p.id === id);
    if (movie) {
        document.getElementById("detallesTitulo").textContent = movie.titulo;
        document.getElementById("detallesGenero").textContent = `Género: ${movie.genero}`;
        document.getElementById("detallesDirector").textContent = `Director: ${movie.director}`;
        document.getElementById("detallesAno").textContent = `Año: ${movie.ano}`;
        document.getElementById("detallesCalificacion").textContent = `Calificación: ⭐ ${movie.calificacion}/10`;
        document.getElementById("detallesDescripcion").textContent = movie.sinopsis;
        document.getElementById("detallesImagen").src = movie.poster;
    }

    let modal = new bootstrap.Modal(document.getElementById('modalDetalles'));
    modal.show();
}

function renderizarSlider(){
    let carrusel = document.getElementById("carouselMovies");
    carrusel.innerHTML = "";

    let recientes = peliculasGlobales.slice(0, 6);
    recientes.forEach(p => {
        let item = document.createElement("div");
        item.classList.add("slider-movie-card");
        item.innerHTML = `
            <img src="${p.poster}" class="slider-movie-image" onerror="this.src='https://via.placeholder.com/300x450?text=Poster+No+Disponible';" alt="${p.titulo}">
            <div class="slider-movie-info">
                <h6>${p.titulo}</h6>
                <span class="slider-movie-genero">${p.genero}</span>
                <small class="text-muted"><strong>Año:</strong> ${p.ano} - <strong>Director:</strong> ${p.director}</small>
                <div class="slider-movie-rating">⭐ ${p.calificacion}/10 </div>
            </div>
        `;
        carrusel.appendChild(item);
    });
}

function scrollSlider(direccion){
    let slider = document.getElementById("carouselMovies");
    let scrollAmount = 200;
    slider.scrollLeft += direccion * scrollAmount;
}