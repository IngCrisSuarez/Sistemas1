const express = require("express");
const {API_VERSION} = require("./constantes");

const app = express();
const authRoutes = require("./router/auth");
const userRoutes = require("./router/user");

//Importar los archivos de ruta
app.use(express.static("uploads"));

//COnfigure Body Parse Petcions HTTP
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// COnfigure Header CORS
// COnfigurar las rutas
app.use(`/api/`,authRoutes);
app.use(`/api/`,userRoutes);


module.exports = app;