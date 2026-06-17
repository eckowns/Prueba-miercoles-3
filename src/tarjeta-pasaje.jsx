function tarjetapasaje({ cantidad }) {
  const precio = 12000;
  const total = precio * cantidad;
  return (
    <div className="tarjeta-pasaje">
      <h2>Destino: Pucón</h2>
      <img src="pucon.jpg" alt="Pucón" />
      <p>Precio por pasaje: ${precio}</p>
      <p>Número de pasajes: {cantidad}</p>
      <p>Total a pagar: ${total}</p>
    </div>
  );
}

export default tarjetapasaje;