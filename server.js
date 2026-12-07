/*console.log("Web Serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");

//1 Kirish codelari
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//2 Sessionga bogliq codelar

//3 Viewsga bogliq codelar
app.set("views", "views");
app.set("view engine", "ejs");

//4 Routingga bogliq codelar
app.get("/hello", function(req, res) {
    res.end(`<h1 style="background: purple">Hello World by Andy</h1>`);
});

app.get("/gift", function(req, res) {
    res.end(`<h1 style="background: purple">Siz sovgalar bolimidasiz</h1>`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function() {
    console.log(`The Server is running succesfully on port: ${PORT}`);
}); */



console.log("Web Serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");

//1 Kirish codelari
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//2 Sessionga bogliq codelar

//3 Viewsga bogliq codelar
app.set("views", "views");
app.set("view engine", "ejs");

//4 Routingga bogliq codelar
app.get("/", function(req, res) {
    res.render("rejalar");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function() {
    console.log(`The Server is running succesfully on port: ${PORT}, http://localhost:${PORT}`);
});