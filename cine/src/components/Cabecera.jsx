function Cabecera ({nombre, direccion, telefono, onInicio}){

    return (
        <nav className="navbar navbar-expand-md bg-dark" data-bs-theme="dark">
  <div className="container">
    <a className="navbar-brand" href="#">{nombre}</a>
    <button className="navbar-toggler" type="button"
            data-bs-toggle="collapse" data-bs-target="#menuPrincipal"
            aria-controls="menuPrincipal" aria-expanded="false"
            aria-label="Mostrar u ocultar el menú">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="menuPrincipal">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#" onClick={onInicio}>
            Inicio
          </a>
        </li>
        <li className="nav-item"><a className="nav-link" href="#">{direccion}</a></li>
        <li className="nav-item"><a className="nav-link" href="#">{telefono}</a></li>
      </ul>
    </div>
  </div>
</nav>


    )
}

export default Cabecera