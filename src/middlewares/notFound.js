function notFound(req, res, next){
    res.status(404).json({
        ok:false,
        error: "Ruta NO Encontrada",
        path: req.originalUrl
    });

}


module.exports = {notFound};