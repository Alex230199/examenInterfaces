import { useEffect, useState } from 'react'
import Cabecera from './components/Cabecera.jsx'
import ListaTarjetasPeliculas from './components/ListaTarjetasPeliculas.jsx'
import Carousel from './components/Carousel.jsx'

function getPeliculasFromProyecciones(proyecciones) {
  if (!Array.isArray(proyecciones)) return []

  const peliculas = []
  const nombresPeliculas = []

  for (const proyeccion of proyecciones) {
    const pelicula = proyeccion?.pelicula
    if (pelicula?.nombre && !nombresPeliculas.includes(pelicula.nombre)) {
      peliculas.push(pelicula)
      nombresPeliculas.push(pelicula.nombre)
    }
  }

  return peliculas
}

function App() {
  const [cine, setCine] = useState(null)
  const [error, setError] = useState(null)
  const [peliculaElegida, setPeliculaElegida] = useState(null)

  useEffect(() => {
    fetch('/datos/cine.json')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((data) => setCine(data))
      .catch((error) => {
        console.error('Error al obtener los datos:', error)
        setError(error)
      })
  }, [])

  function onElegirPelicula(pelicula) {
    setPeliculaElegida(pelicula)
  }

  if (error) {
    return <div>Error al cargar los datos: {error.message}</div>
  }

  if (cine === null) {
    return <div>Cargando datos...</div>
  }

  const proyecciones = cine.proyecciones ?? []
  const proyeccionesElegidas = peliculaElegida
    ? proyecciones.filter((proyeccion) => proyeccion.pelicula?.nombre === peliculaElegida.nombre)
    : []

  return (
    <>
      <Cabecera nombre={cine.nombre} direccion={cine.direccion} telefono={cine.telefono} />
      <main className="container">
        <h1>{cine.nombre}</h1>
        <Carousel peliculas={getPeliculasFromProyecciones(proyecciones)} onElegirPelicula={onElegirPelicula} />
        <p>{cine.direccion}</p>
        <h2>Películas en cartelera</h2>
        <ListaTarjetasPeliculas
          peliculas={getPeliculasFromProyecciones(proyecciones)}
          onElegirPelicula={onElegirPelicula}
          
        />

        {peliculaElegida && (
          <section className="mt-4">
            <h3>Salas y horarios: {peliculaElegida.nombre}</h3>
            {proyeccionesElegidas.map((proyeccion) => (
              <p key={`${proyeccion.sala.numero}-${proyeccion.horaComienzo}`}>
                Sala {proyeccion.sala.numero}: {proyeccion.horaComienzo} - {proyeccion.horaFin}
              </p>
            ))}
          </section>
        )}
      </main>
    </>

)
}



export default App
  /*  <main className = "container py-4">
<nav class = "navbar navbar-expand-md bg-dark" data-bs-theme="dark">
    <div class="container">
        <a class= "navbar-brand" href = "#">Cines Colmo</a>
        <a class= "navbar-brand" > Calle de las penurias nº9</a>
        <a class= "navbar-brand" > 985933333</a>
     
    </div>
</nav>

<div id ="carruselCartelera" class="carousel slide" data-bs-rise="carousel">
 
    <div class="carousel-inner">
        <div class="carousel-item active">
            <img src = "./carteles/codigo-rojo.svg" class="d-block w-25" alt="bosque"></img>
            <div class= "carousel-caption d-none d-md-block">
                <h5>Codigo rojo</h5>
                <p>Francisco Urdangarín</p>
            </div>
        </div>
        
    </div>
    <div class="carousel-inner">
        <div class="carousel-item active">
            <img src = "./carteles/el-bosque-que-canta.svg" class="d-block w-25" alt="bosque"></img>
            <div class= "carousel-caption d-none d-md-block">
                <h5>El bosque que canta</h5>
                <p>Jessica chestain</p>
            </div>
        </div>
        
    </div>

       <div class="carousel-item">
        <div class="carousel-item active">
            <img src = "./carteles/el-faro-del-norte.svg" class="d-block w-25" alt="faro"></img>
            <div class= "carousel-caption d-none d-md-block">
                <h5>El faro que canta</h5>
                <p>Bartolomé Ruiz</p>
            </div>
        </div>
    </div>

       <div class="carousel-item">
        <div class="carousel-item active">
            <img src = "./carteles/la-ultima-orbita.svg" class="d-block w-25" alt="orbita"></img>
            <div class= "carousel-caption d-none d-md-block">
                <h5>La última óbita</h5>
                <p>Cayetana Ruin</p>
            </div>
        </div>
    </div>

       <div class="carousel-item">
        <div class="carousel-item active">
            <img src = "./carteles/verano-en-aviles.svg" class="d-block w-25" alt="avilés"></img>
            <div class= "carousel-caption d-none d-md-block">
                <h5>verano en Avilés</h5>
                <p>Arancha Abascal</p>
            </div>
        </div>
    </div>

    <button class = "carousel-control-prev" type ="button"
    data-b-target="#carrouselCartelera" data-bs-slide="prev">
        <span class ="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class ="visually-hidden">Anterior</span>
    </button>

    <button class = "carousel-control-next" type ="button"
    data-b-target="#carrouselCartelera" data-bs-slide="next">
        <span class ="carousel-control-next-icon" aria-hidden="true"></span>
        <span class ="visually-hidden">Siguiente</span>
    </button>

</div>
    <div class= "container my-4">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <img src = "./carteles/codigo-rojo.svg"></img>
          <h5 class = "card-title">Codigo rojo</h5>
          <h5 class = "card-director">Francisco Urdanarin</h5>
        </div>
      </div>
    </div>
<div class= "container my-4">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <img src = "./carteles/el-bosque-que-canta.svg"></img>
          <h5 class = "card-title">El bosque que canta</h5>
          <h5 class = "card-director">Jessica Chestain</h5>
        </div>
      </div>
    </div>
<div class= "container my-4">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <img src = "./carteles/el-faro-del-norte.svg"></img>
          <h5 class = "card-title">El faro del norte</h5>
          <h5 class = "card-director">Jessica Chestain</h5>
        </div>
      </div>
    </div>
<div class= "container my-4">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <img src = "./carteles/la-ultima-orbita.svg"></img>
          <h5 class = "card-title">La última órbita</h5>
          <h5 class = "card-director">Jessica Chestain</h5>
        </div>
      </div>
    </div>

    <div class= "container my-4">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <img src = "./carteles/verano-en-aviles.svg"></img>
          <h5 class = "card-title">Verano en Avilés</h5>
          <h5 class = "card-director">Aurelio Sánchez</h5>
        </div>
      </div>
    </div>
  </div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</main>

  )
}
*/
