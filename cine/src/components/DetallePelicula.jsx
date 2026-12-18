function DetallePelicula({ pelicula }) {
     return(
        <div className="row">
            <div className = "col-12 col-md-6">
                <img src={pelicula.url} alt={pelicula.nombre} className="img-fluid" />
                </div>
                <div className = "col-12 col.md-6">
            <h2>{pelicula.nombre}</h2>
            <table className="able table-striped">
                        <caption>Horarios y Salas</caption>
                        <thead key= {proeccion + index}>
                            <tr>
                                <th scope= "col">Comienzo</th>
                                <th scope= "col">Fin</th>
                                <th scope= "col">Sala</th>
                                <th scope= "col">Duracion</th>
                            </tr>
                        </thead>
                        <tbody key= {proyeccion + index}>
                            {proyecciones.map((proyeccion, index) => (
                                <tr key={proyeccion + index}>
                                    <td>{proyeccion.horaComienzo}</td>
                                    <td>{proyeccion.horaFin}</td>
                                    <td>{proyeccion.duracion}</td>
                                    <td>{proyeccion.sala.numero}</td>
                                </tr>
                            ))
                            }
                        </tbody>
                    

                

            </table>
            <p><strong>Director:</strong> {pelicula.director}</p>
            <p><strong>Resumen:</strong> {pelicula.resumen}</p>
            <img src={pelicula.url} alt={pelicula.nombre} />
        </div>
     )

}

export default DetallePelicula