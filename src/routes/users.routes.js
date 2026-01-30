import {Router} from 'express';

const router = Router();

const users = [];

router.get('/', (req, res) => {
  res.json(users);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `El ID es: ${id}` });
});

router.post('/', (req, res) => {
  const {firstName , lastName , telephone, age} = req.body;
  if(!firstName & typeof firstName !== 'string'){
    return res.json({message: 'El campo nombre debe ser una cadena de texto'});
  }

  if(!lastName & typeof lastName !== 'string'){
    return res.json({message: 'El campo apellido debe ser una cadena de texto'});
  }

  if(age <= 18 && age > 110){
    return res.json({message: 'El campo edad debe ser mayor a 18'});
  }

  if(telephone.length < 9){
    return res.json({message: 'El campo telefono debe tener al menos 9 digitos'});
  }

  const id = crypto.randomUUID();

  users.push({
    id,
    firstName,
    lastName,
    telephone,
    age,
    products: []
  })

  res.json({message: 'Usuario creado exitosamente', id});
});

router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;
  res.json({id, ...body});
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `El usuario con ID ${id} fue eliminado` });
});

export default router;