import './App.css'
import saludarBus from './saludosbus'
import TarjetaPasaje from './tarjeta-pasaje'
function App() {

  return (
    <>
     <p>{saludarBus()}</p>
     
        <TarjetaPasaje cantidad={2} />

       
            

    </>
  )
}

export default App