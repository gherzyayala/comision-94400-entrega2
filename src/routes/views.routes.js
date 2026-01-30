import {Router} from 'express';

const router = Router();

router.get('/', (req, res) => {
    const test = {
        name:'Hola',
    }
    res.render('index', {test});
});

router.get('/users', (req, res) => {
    const users=[
  { "firstName": "Juan", "lastName": "Pérez", "telephone": "999111001", "age": 10 },
  { "firstName": "María", "lastName": "Gómez", "telephone": "999111002", "age": 34 },
  { "firstName": "Carlos", "lastName": "Ramírez", "telephone": "999111003", "age": 41 },
  { "firstName": "Ana", "lastName": "Torres", "telephone": "999111004", "age": 25 },
  { "firstName": "Luis", "lastName": "Flores", "telephone": "999111005", "age": 37 },
  { "firstName": "Sofía", "lastName": "Vargas", "telephone": "999111006", "age": 29 },
  { "firstName": "Diego", "lastName": "Rojas", "telephone": "999111007", "age": 33 },
  { "firstName": "Valeria", "lastName": "Castillo", "telephone": "999111008", "age": 26 },
  { "firstName": "Jorge", "lastName": "Mendoza", "telephone": "999111009", "age": 8 },
  { "firstName": "Lucía", "lastName": "Ortega", "telephone": "999111010", "age": 31 },
  { "firstName": "Miguel", "lastName": "Herrera", "telephone": "999111011", "age": 39 },
  { "firstName": "Camila", "lastName": "Pineda", "telephone": "999111012", "age": 24 },
  { "firstName": "Andrés", "lastName": "Salazar", "telephone": "999111013", "age": 36 },
  { "firstName": "Paola", "lastName": "Reyes", "telephone": "999111014", "age": 27 },
  { "firstName": "Fernando", "lastName": "Cruz", "telephone": "999111015", "age": 42 },
  { "firstName": "Daniela", "lastName": "Morales", "telephone": "999111016", "age": 30 },
  { "firstName": "Ricardo", "lastName": "Navarro", "telephone": "999111017", "age": 48 },
  { "firstName": "Natalia", "lastName": "León", "telephone": "999111018", "age": 22 },
  { "firstName": "Alberto", "lastName": "Silva", "telephone": "999111019", "age": 15 },
  { "firstName": "Gabriela", "lastName": "Fuentes", "telephone": "999111020", "age": 32 }
]

const userUpdated = users.map(user => {
    if(user.age >= 18){
        return {...user, isAdult: true};
    }
    return {...user, isAdult: false};
});
    res.render('users',{users:userUpdated});
});

router.get('/products', (req, res) => {
    res.render('products');
});

router.get('/messages', (req, res) => {
    res.render('messages');
});


export default router;