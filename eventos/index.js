//importar dependencia
const express = require ("express");
const cors = require ("cors");
    //1.1- importar la funcion de conexion del archivo database/conection.js
    const conectiondb = require ("./database/conection");
    //1.2- ejecutar la funcion de conexion
    conectiondb();    
    // Importar rutas Northwind
    const productRoutes = require("./routes/product.routes");
    const customerRoutes = require("./routes/customer.routes");
    const categoryRoutes = require("./routes/category.routes");
    const orderRoutes = require("./routes/order.routes");
    const employeeRoutes = require("./routes/employee.routes");
    const supplierRoutes = require("./routes/supplier.routes");
    const shipperRoutes = require("./routes/shipper.routes");
    const orderdetailRoutes = require("./routes/orderdetail.routes");
    const territoryRoutes = require("./routes/territory.routes");
    const regionRoutes = require("./routes/region.routes");
    const customerdemographicsRoutes = require("./routes/customerdemographics.routes");
    const customercustomerdemoRoutes = require("./routes/customercustomerdemo.routes");
    const employeeterritoryRoutes = require("./routes/employeeterritory.routes");
//crear servidor
const app = express();
const PORT = 3690;
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const Pro= [

];
//configurar cors
app.use(cors());//hace ue toda la aplicacion use cors

//convertir los datos del body a objetos
app.use(express.json());//convierte todos los datos que llegan al body en un json
app.use(express.urlencoded(//
    {                      //
        extended:true      //permite acceder a los datos del body mas facilmente
    }                      //
));
const pdfRoutes = require("./routes/pdf.routes");

app.use("/api/pdf", pdfRoutes);

// Rutas Northwind
app.use("/api/v1/product", productRoutes);
app.use("/api/v1/customer", customerRoutes);
app.use("/api/v1/category", categoryRoutes);
app.use("/api/v1/order", orderRoutes);
app.use("/api/v1/employee", employeeRoutes);
app.use("/api/v1/supplier", supplierRoutes);
app.use("/api/v1/shipper", shipperRoutes);
app.use("/api/v1/orderdetail", orderdetailRoutes);
app.use("/api/v1/territory", territoryRoutes);
app.use("/api/v1/region", regionRoutes);
app.use("/api/v1/customerdemographics", customerdemographicsRoutes);
app.use("/api/v1/customercustomerdemo", customercustomerdemoRoutes);
app.use("/api/v1/employeeterritory", employeeterritoryRoutes);
app.use('/doc', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

//poner el servidor a escuchar
app.listen(PORT,()=> {
    console.log(`el server is running on http://localhost:${PORT}`);
})