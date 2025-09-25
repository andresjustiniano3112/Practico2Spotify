const express = require("express");
const path = require("path");
const morgan = require("morgan");
const methodOverride = require("method-override");
const expressLayouts = require("express-ejs-layouts");

const publicRoutes = require("./src/routes/public.routes");
const adminRoutes  = require("./src/routes/admin.routes");

const app = express();
const PORT = 8080;


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layouts/main");


app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true })); 
app.use(methodOverride("_method"));              
app.locals.API_BASE = "http://localhost:3000";  



app.use("/", publicRoutes);
app.use("/admin", adminRoutes);

app.use("/assets", express.static(path.join(__dirname, "public")));

app.listen(PORT, () => console.log(`🖥️ Front EJS en http://localhost:${PORT}`));
