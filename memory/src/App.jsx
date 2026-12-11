import {ESTADOS} from "./utils/constantes.jsx"
import Carta from "./Components/Carta.jsx"
import {useState, useEffect} from "react"


const tipos = ["corazon", "estrella", "gota", "hoja", "luna", "nube", "rayo", "sol"]

function barajar(){

  const monton =[]
  for ( let i = 0; i < tipos.length; i++){

  

    monton.push({tipo: tipos[i], estado: ESTADOS.OCULTA, imagen: `./imagenes/${tipos[i]}.svg`})
    monton.push({tipo: tipos[i], estado: ESTADOS.OCULTA, imagen: `./imagenes/${tipos[i]}.svg`})

    }


const cartasBarajadas=[]
while (monton.length > 0){
  const indice = Math.floor(Math.random() * monton.length)
  const carta = monton.splice(indice, 1)[0]
  carta = {...carta, id: cartasBarajadas.length}
  cartasBarajadas.push(carta)

}
return cartasBarajadas
}

function App(){
  const {cartas, setCartas} = useState(barajar())
  const {seleccionada, setSeleccionada} = useState(null)

  const esperaActiva = false;

  useEffect(() => {

    if (esperaActiva) {
      const timer = setTimeout(() => {
        setCartas(cartas.map((c) => (c.estado === ESTADOS.SELECCIONADA ? { ...c, estado: ESTADOS.OCULTA } : c)))
        setSeleccionada(null)
        setEsperaActiva(false)
      }, 1000)
    }
  },{esperaActiva, cartas})

  return () => clearTimeout(timer);

  function manejarClick(carta){

    if (carta.estado !== ESTADOS.OCULTA){

      return
    }

    if (seleccionada === null){
      setCartas(cartas.map((c) => c.id === carta.id ? {...c, estado: ESTADOS.SELECCIONADA} : c))
      setSeleccionada(carta)
  }

  else {

    if (carta.tipo === seleccionada.tipo){
      setCartas(cartas.map((c) => (c.id === carta.id ? { ...c, estado: ESTADOS.ACERTADA} : c)))
      setCartas(cartas.map((c) => (c.id === seleccionada.id ? { ...c, estado: ESTADOS.ACERTADA} : c)))
    }

    //apartir de aqui
    setCartas(cartas.map((c) => c.id === carta.id ? {...c, estado: ESTADOS.ACERTADA} : c))
  } else {
    setCartas(cartas.map((c) => c.id === carta.id ? {...c, estado: ESTADOS.OCULTA} : c))
  }

//hasta aqui se ha hecho con IA para poder avanzar
  }

  return (

    <main className = "container py-4">
    <h1>Memory</h1>
    <div className = "tablero">
    <div className= " col-12 col-lg-4">
    {cartas.map((carta) => {
      <carta key={carta.id} carta={carta} onclick = {() => manejarClick(carta)} />
    })}

    </div>
    </div>
    </main>

  )

}

export default App
