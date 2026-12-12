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



// console.log("Web Serverni boshlash");
// const express = require("express");
// const app = express();


// //MongoDB chaqirish
// const db = require("./server").db();

// //1 Kirish codelari
// app.use(express.static("public"));
// app.use(express.json());
// app.use(express.urlencoded({extended: true}));

// //2 Sessionga bogliq codelar

// //3 Viewsga bogliq codelar
// app.set("views", "views");
// app.set("view engine", "ejs");

// //4 Routingga bogliq codelar
// app.post("/create-item", (req,res) =>{
//     console.log("user entered /create-item");
//     //ToDo: code with db here
//     console.log(req.body);
//     const new_reja = req.body.reja;
//     db.collection("plans").insertOne({reja: new_reja}, (err,data) => {
//         if(err) {
//             console.log(err);
//             res.end("something went wrong");
//         } else {
//             res.end("succesfully added");
//         }
//     });
// });

// app.get("/", function(req, res) {
//     console.log("user entered /");
//     db.collection("plans").find().toArray((err, data) => {
//         if (err) {
//             console.log(err);
//             res.end("something went wrong");
//         } else {
//             res.render("Reja", {items:data});
//         }
//     });
// });

// module.exports = app;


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
    res.end(<h1 style="background: purple">Hello World by Andy</h1>);
});

app.get("/gift", function(req, res) {
    res.end(<h1 style="background: purple">Siz sovgalar bolimidasiz</h1>);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function() {
    console.log(The Server is running succesfully on port: ${PORT});
}); */

console.log("Web Serverni boshlash");
const express = require("express");
const app = express();

//MongoDB chaqirish
const db = require("./server").db();
const mongodb = require("mongodb");

//1 Kirish codelari
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//2 Sessionga bogliq codelar

//3 Viewsga bogliq codelar
app.set("views", "views");
app.set("view engine", "ejs");

//4 Routingga bogliq codelar
app.post("/create-item", (req, res) => {
  console.log("user entered /create-item");
  //ToDo: code with db here
  console.log(req.body);
  const new_reja = req.body.reja;

  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    if(err) {
      console.log("ERROR", err)
    };
    console.log("ishladi");
    res.json(data.ops[0]);
  });
});

app.post("/delete-all", (req,res) => {
  if(req.body.delete_all) {
    db.collection("plans").deleteMany(function() {
      res.json({state: "all plans has been deleted"});
    });
  }
});

app.post("/delete-item",(req,res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne({_id: new mongodb.ObjectId(id)}, function(err,data) {
    res.json({ state: "success"});
  });

});

app.post("/edit-item", (req,res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate({_id: new mongodb.ObjectId(data.id)}, {$set:{reja: data.new_input}}, function(err,data) {
    res.json({state: "succes"});
  });
});

app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("something went wrong");
      } else {
        res.render("reja", { items: data });
      }
    });
});

module.exports = app;