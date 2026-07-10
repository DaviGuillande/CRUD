const logMiddleware = (req, res, next) => {

    console.log(req.method, req.url, new Date().toLocaleTimeString('pt-BR'))
    next()
}

module.exports = {
    logMiddleware
}