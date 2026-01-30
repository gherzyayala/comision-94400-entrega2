import {Router} from 'express';

const router = Router();

const products = [];

router.get('/', (req, res) => {
  res.json(products);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `El ID es: ${id}` });
});

router.post('/', (req, res) => {
  const {title , description , price, stock , idUser} = req.body;
  if(!title & typeof title !== 'string'){
    return res.json({message: 'El campo titulo debe ser una cadena de texto'});
  }

  if(!description & typeof description !== 'string'){
    return res.json({message: 'El campo descripcion debe ser una cadena de texto'});
  }

  if(price > 0 & typeof price !== 'number'){
    return res.json({message: 'El campo precio debe ser un numero mayor a 0'});
  }

  const id = crypto.randomUUID();

  products.push({
    id,
    title,
    description,
    price,
    stock,
    idUser
  })

  res.json({message: 'Producto creado exitosamente', id});
});

router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;
  res.json({id, ...body});
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `Producto con ID ${id} fue eliminado` });
});

export default router;