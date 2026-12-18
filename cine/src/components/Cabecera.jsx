function Cabecera ({nombre, direccion, telefono}){

    return (
        <nav class="navbar navbar-expand-md bg-dark" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="#">{nombre}</a>
    <button class="navbar-toggler" type="button"
            data-bs-toggle="collapse" data-bs-target="#menuPrincipal"
            aria-controls="menuPrincipal" aria-expanded="false"
            aria-label="Mostrar u ocultar el menú">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menuPrincipal">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Inicio</a>
        </li>
        <li class="nav-item"><a class="nav-link" href="#">{direccion}</a></li>
        <li class="nav-item"><a class="nav-link" href="#">{telefono}</a></li>
      </ul>
    </div>
  </div>
</nav>


    )
}

export default Cabecera