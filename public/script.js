const crearProducto = document.getElementById('crearProducto');

crearProducto.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = crearProducto.title.value;
  const description = crearProducto.description.value;
  const price = parseFloat(crearProducto.price.value);
  const stock = parseInt(crearProducto.stock.value);
  const idUser = crearProducto.idUser.value;
  try{
    fetch('http://localhost:8080/api/products',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        
        title,
        description,
        price,
        stock,
        idUser
    
    })
    })

    console.log('Producto creado');
    crearProducto.reset();
    } catch(error){
        console.log('Error:');
  }
  
});
