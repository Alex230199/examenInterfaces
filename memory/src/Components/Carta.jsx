import {ESTADOS} from '../utils/constantes'

function Carta ({ carta, onClick }) {
     const visible = carta.estado !== ESTADOS.OCULTA

    return (
        <button type = "button" onClick ={() => onClick(carta)} DISABLED = {visible}>

            {

            visible ? <img src = {carta.imagen} alt = {carta.tipo} /> : <span>? </span>
          
            
            }
        </button>
    )

}

export default Carta