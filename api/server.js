require("dotenv").config();
const express = require("express");
const http = require("http");
const bodyParser = require("body-parser");
var cors = require("cors");
const path = require("path");
const session = require("express-session");

// const FileStore = require('session-file-store')(session);
const cookieParser = require("cookie-parser");
var bcrypt = require("bcryptjs");
const cron = require("cron").CronJob;

// const routes = require('./routes/routes');
const config = require("./config/config.js");
var models = require("./models/index.js");
var dataSeeder = require("./models/data_seeder.js");
const server = http.Server(express);
const moment = require("moment-timezone");
const app = express();
var fileStoreOptions = {
  ttl: 28800, // 8 Hours
};
app.use(
  session({
    secret: "TÓuRËrP",
    cookie: { maxAge: 60 * 60 * 1000 }, //Session timeout after 1 hour of inactivity
    resave: true,
    rolling: true,
    saveUninitialized: false,
    // store: store,
  }),
);
const corsOptions = {
  // origin: "http://localhost:4200/"
  origin: "*",
};

app.use(cors(corsOptions));
app.use(cookieParser());
// app.use(bodyParser.urlencoded({ limit: '50mb', extended: false, parameterLimit: 50000 }));
app.use(
  bodyParser.urlencoded({
    limit: "256mb",
    extended: true,
    parameterLimit: 50000,
  }),
);
app.use(bodyParser.json({ limit: "256mb" }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, 'public')))
app.use(express.static(__dirname + "public"));
app.use("/public", express.static("public"));
//-------------------file upload--------------------------

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const multer = require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    cb(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname),
    );
  },
});
const upload = multer({ storage: storage });
// end file upload code-----------------------------------------

// app.use(routes)
const router = express.Router();
const routes = require("./routes/routes")(router, {});

// For Local
app.use("/", routes);
// For Live
// app.use('/directory_path', routes);
// require('./routes/routes.js')(app);
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Original cron jobs

// Comment on server
models.sequelize
  .sync()
  .then(function () {
    console.log("Main database connection....");
    if (config.NODE_ENV == "development" && config.IS_RUN_SEED == 1) {
      dataSeeder.data.insertData(); // Just use it in development, at the first time execution!. Delete it in production
    }
  })
  .catch(function (e) {
    throw new Error(e);
  });

const socketIO = require("./socket");
const PORT = config.PORT;

// listen for requests
var finalServer = app.listen(PORT, () => {
  console.log("Connected successfully on port " + PORT);
});

// Initialize Socket.io
socketIO.init(finalServer);
