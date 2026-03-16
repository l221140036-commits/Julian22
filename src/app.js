const express=require("express");
const morgan=require("morgan");

const indexRoutes=require("./routes/indexRoutes");
const healthRoutes=require("./routes/healtRoutes");

const {notFound}=require("./middlewares/notFound");  
const {errorHandler}=require("./middlewares/errorHandler");
const {PORT}=require("./config/env");

//const{healt}=require("./controllers/healtController");

const app=express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/", indexRoutes);
app.use("/", healthRoutes);

app.use(notFound);
app.use(errorHandler);  

app.listen(PORT,"0.0.0.0",()=>{
    console.log(`Servidor escuchando en el puerto ${PORT}`);
})
