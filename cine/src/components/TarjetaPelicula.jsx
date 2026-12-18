function TarjetaPelicula ({nombre, director, onElegirPelicula, urlImagen}){
    return (
        <div className="card h - 100">
            <img src={urlImagen} className="card-img-top" alt={nombre} />
            <div className="card-body">
                <h3 className="card-title">{nombre}</h3>
                <p className="card-text">{director}</p>
                <button type ="button" className="btn btn-primary onClick ={onElegirPelicula">
                    Salas y Horarios
                </button>
            </div>
        </div>
    )
}

export default TarjetaPelicula