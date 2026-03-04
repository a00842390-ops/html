const express = require('express');
const { validarArrayNoVacio, esFechaValida } = require('./funciones/validarDatos');
const { procesarVenta } = require('./funciones/ventas');
const app = express();
const port = 3000;
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
app.use(express.json());

app.listen(port, () => { console.log(`API running at http://localhost:${port}`) });

// Ejercicio 1 cors:
{
    app.use(cors({
        origin:
            'http://localhost:3000'
        ,
    }));
}

// Ejercicio 2 Morgan:
app.use(morgan('dev'));


//Ejercicio 3 Rate Limit:
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    handler: (req, res) => {
        return res.status(429).json({
            error: "Demasiadas peticiones, intente mas tarde"
        });
    }
});
app.use(apiLimiter);

//Ejercicio 4 ApiKey:
function apiKeyMiddleware(req, res, next) {
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== '123456') {
        return res.status(403).json({
            error: "API Key inválida"
        });
    }
    next();
}
app.use(apiKeyMiddleware);

app.post('/raiz', (req, res) => {
    const { numero } = req.body;
    const num = Number(numero);

    if (numero === undefined || isNaN(num)) {
        return res.status(400).json({
            error: "Debes enviar un número válido"
        });
    }
    if (num < 0) {
        return res.status(400).json({
            error: "El número debe ser positivo o cero para calcular la raíz cuadrada real."
        });
    }

    const raiz = Math.sqrt(num);

    res.json({
        numero: num,
        raizCuadrada: raiz,
        mensaje: `La raíz cuadrada de ${num} es ${raiz}`
    });
});

app.post('/procesar/venta', (req, res) => {
    const { productos, fechaventa } = req.body;

    if (!validarArrayNoVacio(productos)) {
        return res.status(400).json({
            error: "No se recibieron productos."
        });
    }

    if (!esFechaValida(fechaventa)) {
        return res.status(400).json({
            error: "La fecha no es válida."
        });
    }

    const respuesta = procesarVenta(productos);

    if (respuesta.error) {
        return res.status(400).json({
            error: respuesta.error
        });
    }

    res.status(200).json({
        ...respuesta,
        fecha: fechaventa
    });

});

const sequelize = require('./config/db');

sequelize.authenticate()
    .then(() => {
        console.log('Database synced');
    })
    .catch(err => {
        console.error('Error syncing database:', err);
    });
