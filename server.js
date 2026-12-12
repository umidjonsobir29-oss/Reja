const http = require("http");

const mongodb = require("mongodb");

let db;
const connection = "mongodb+srv://umidjonsobir29_db_user:oGxPJKspIZ7x4BWo@andy.xpuxemb.mongodb.net/reja"

mongodb.connect(
  connection,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("Error on connection MongoDB",);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The Server is running succesfully on port: ${PORT}, http://localhost:${PORT},`
        );
      });
    }
  },
);


