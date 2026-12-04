let globalerrors = (err,req,res,next)=>{
console.error(err.stack)
res.status(500).send("something went wrong ")
next();

}
module.exports = globalerrors