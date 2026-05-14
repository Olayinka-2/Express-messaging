const { error } = require("console");
const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

app.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages });
});

const router = express.Router();

router.get("/new", (req, res) => {
  res.render("form");
});

app.get("/message/:id", (req, res, next) => {
  const id = parseInt(req.params.id);

  const message = messages[id];
  if (!message) {
    const error = new Error(`Message ${id} not found`);
    error.statusCode = 404;
    return next(error);
  }
  res.render("message", { message: message });
});

router.post("/new", (req, res) => {
  const author = req.body.author;
  const messageText = req.body.messageText;
  messages.push({ text: messageText, user: author, added: new Date() });
  res.redirect("/");
});

app.use("/", router);

app.use((err, req, res, next) => {
   console.error(err);
   const status = err.statusCode || 500;
   res.status(status).render('404', {message: err.message})
  console.log(error);
});

app.listen(3000);
