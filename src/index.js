import express from 'express';
import productRouter from './routes/products.routes.js';
import userRouter from './routes/users.routes.js';
import {basePath} from './utils/basePath.js';
import {engine} from 'express-handlebars';
import viewsRouter from './routes/views.routes.js';
import { Server } from 'socket.io';
import {createServer} from 'http';

const app = express();

const httpServer = createServer(app);

const socketServer = new Server(httpServer);

app.use(express.json());
express.urlencoded({extended: true});

/* Vistas */
app.use(express.static(basePath + '/public'));
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: basePath + '/src/views/layouts',
}));

app.set('view engine', 'hbs');
app.set('views', basePath + '/src/views');

app.use('/inicio',viewsRouter);
/* Vistas */

app.use('/api/products',productRouter);
app.use('/api/users',userRouter);

socketServer.on('connection', socket => {
    socket.on('palabra-clave', data => {
        socketServer.emit('palabra-clave',data);
        console.log(data);
    })
    
});

httpServer.listen(8080, () => console.log('Server is running on port 8080'));