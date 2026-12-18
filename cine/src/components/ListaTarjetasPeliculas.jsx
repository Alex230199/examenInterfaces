import TarjetaPelicula from './TarjetaPelicula.jsx';

function ListaTarjetasPeliculas({ peliculas, onElegirPelicula }) {
return (
    <>
    <h2>Cartelera</h2>
    <div className="row">
        {peliculas.map((pelicula) => (
            <div key ={pelicula.nombre} className="col-md-4 mb-4">
                <TarjetaPelicula
                    nombre={pelicula.nombre}
                    director={pelicula.director}
                    urlImagen={pelicula.url}
                    onElegirPelicula={() => onElegirPelicula(pelicula)}
                />
            </div>
        ))}
    </div>
    </>
)
}

export default ListaTarjetasPeliculas