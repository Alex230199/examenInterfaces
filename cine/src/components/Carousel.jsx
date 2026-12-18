    
  
    import ListaTarjetasPeliculas from './ListaTarjetasPeliculas.jsx'


function Carousel({ peliculas, onElegirPelicula }) {

    return (
        <div id="carruselPeliculas" className="carousel slide" data-bs-ride="carousel">

           
            <div className="carousel-indicators">
                {peliculas.map((pelicula, index) => (
                <button type="button" data-bs-target="#carruselPeliculas"
                    data-bs-slide-to={index} className="active" aria-current="true"
                    aria-label={`Imagen ${index + 1}`}></button>
                    ))}

            </div>

           
            <div className="carousel-inner">
                {peliculas.map((pelicula, index) => (
                    <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
      <img src={pelicula.url} className="d-block w-100" alt={pelicula.nombre} />
     
      <div className="carousel-caption d-none d-md-block">
        <h5>{pelicula.nombre}</h5>
        <p>{pelicula.resumen}</p>
        <button type= "button" className= "btn btn-primary" onClick={() => onElegirPelicula(pelicula)}>
          Salas y horarios
        </button>
      </div>
      </div>
      
        ))}

        </div>

           
            <button className="carousel-control-prev" type="button"
                data-bs-target="#carruselPeliculas" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Anterior</span>
            </button>
            <button className="carousel-control-next" type="button"
                data-bs-target="#carruselPeliculas" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Siguiente</span>
            </button>

        </div >

    )

}

export default Carousel
