function Casilla ({ carta, estado = ''}){
    return (
        <input
        className = {'casilla ${estado}'}
        value1= {carta = './public/corazon.svg'}
        value2= {carta = './public/corazon.svg'}
        valu23= {carta = './public/gota.svg'}
        value4= {carta = './public/hoja.svg'}
        value5= {carta = './public/luna.svg'}
        valu6= {carta = './public/nube.svg'}
        value7= {carta = './public/rayo.svg'}
        value8= {carta = './public/sol.svg'}
        onChange ={onCambio}
        />
    )
}

export default Casilla