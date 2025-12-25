import express from "express";
const app = express();

// CORS middleware (ставим ПЕРВЫМ!)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With"
  );
  res.header("Access-Control-Allow-Credentials", "true");

  // Обработка preflight запросов
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

// Middleware для парсинга JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логирование запросов (для отладки)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});

// Создаем Router для пользователей
const userRouter = express.Router();

// Временное хранилище данных
let users = [
  { id: 1, name: "Азиз", email: "aziz@example.com" },
  { id: 2, name: "Дилноза", email: "dilnoza@example.com" },
];

// GET - получить всех пользователей
userRouter.get("/", (req, res) => {
  res.json(users);
});

// GET - получить пользователя по ID
userRouter.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }
  res.json(user);
});

// POST - создать нового пользователя
userRouter.post("/", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT - обновить пользователя
userRouter.put("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }
  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  res.json(user);
});

// PATCH - частично обновить пользователя
userRouter.patch("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }
  if (req.body.name !== undefined) user.name = req.body.name;
  if (req.body.email !== undefined) user.email = req.body.email;
  res.json(user);
});

// DELETE - удалить пользователя
userRouter.delete("/:id", (req, res) => {
  const index = users.findIndex((u) => u.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }
  users.splice(index, 1);
  res.json({ message: "Пользователь удален" });
});

// Подключаем router к приложению
app.use("/api/users", userRouter);

// Главная страница
app.get("/", (req, res) => {
  res.json({
    message: "Добро пожаловать в API",
    endpoints: {
      users: "/api/users",
    },
  });
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту http://localhost:${PORT}`);
});
