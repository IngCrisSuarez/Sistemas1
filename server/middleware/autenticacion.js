function ensureAuth(req, res, next){
    console.log("Estas en el metodo de autenticacion");
    // todo el codigo para validar el usaurio
    next();
}

module.exports= {
    ensureAuth,
}