import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "restaraunt.db");
const db = new Database(dbPath);

db.pragma("foreign_keys = ON");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Добавляем колонку phone если её нет
try {
  db.exec(`ALTER TABLE users ADD COLUMN phone TEXT`);
} catch (error) {
  // Колонка уже существует, игнорируем ошибку
}

db.exec(`
  CREATE TABLE IF NOT EXISTS dishes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price TEXT NOT NULL,
    weight TEXT NOT NULL,
    description TEXT NOT NULL,
    ingredients TEXT,
    image_path TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS user_favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    dish_id TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (dish_id) REFERENCES dishes(id) ON DELETE CASCADE,
    UNIQUE(user_id, dish_id)
  )
`);

try {
  const dishesCount = db.prepare("SELECT COUNT(*) as count FROM dishes").get();
  if (dishesCount.count === 0) {
    const menuItems = [
      {
        id: "salad-1",
        name: "Caprese",
        category: "Салаты",
        price: "800",
        weight: "250 г",
        description:
          "Салат из свежих томатов, моцареллы и базилика, заправленный оливковым маслом",
        ingredients: JSON.stringify([
          "Томаты",
          "Моцарелла",
          "Базилик",
          "Оливковое масло",
        ]),
      },
      {
        id: "salad-2",
        name: "Insalata di rucola",
        category: "Салаты",
        price: "750",
        weight: "200 г",
        description:
          "Свежий салат из рукколы с пармезаном, вялеными томатами и бальзамическим уксусом",
        ingredients: JSON.stringify([
          "Руккола",
          "Пармезан",
          "Вяленые томаты",
          "Бальзамический уксус",
        ]),
      },
      {
        id: "salad-3",
        name: "Insalata mista",
        category: "Салаты",
        price: "650",
        weight: "280 г",
        description:
          "Смешанный салат из свежих овощей с оливковым маслом и лимонным соком",
        ingredients: JSON.stringify([
          "Салат",
          "Помидоры",
          "Огурцы",
          "Перец",
          "Лук",
        ]),
      },
      {
        id: "salad-4",
        name: "Insalata di mare",
        category: "Салаты",
        price: "1200",
        weight: "300 г",
        description:
          "Салат из морепродуктов с оливками, лимоном и свежей зеленью",
        ingredients: JSON.stringify([
          "Креветки",
          "Кальмары",
          "Оливки",
          "Лимон",
          "Зелень",
        ]),
      },
      {
        id: "pizza-1",
        name: "Pizza con mortadella",
        category: "Пицца",
        price: "1200",
        weight: "350 г",
        description:
          "Пицца с изысканным сочетанием сливочного сыра, нежной колбасы и хрустящих орехов",
        ingredients: JSON.stringify([
          "Тесто",
          "Сливочный сыр",
          "Мортаделла",
          "Орехи",
        ]),
      },
      {
        id: "pizza-2",
        name: "Pizza Margherita",
        category: "Пицца",
        price: "900",
        weight: "350 г",
        description:
          "Классическая пицца с томатным соусом, моцареллой и свежим базиликом",
        ingredients: JSON.stringify([
          "Тесто",
          "Томатный соус",
          "Моцарелла",
          "Базилик",
        ]),
      },
      {
        id: "pizza-3",
        name: "Pizza Quattro Stagioni",
        category: "Пицца",
        price: "1400",
        weight: "380 г",
        description:
          "Пицца четыре сезона с артишоками, грибами, ветчиной и оливками",
        ingredients: JSON.stringify([
          "Тесто",
          "Томатный соус",
          "Артишоки",
          "Грибы",
          "Ветчина",
          "Оливки",
        ]),
      },
      {
        id: "pizza-4",
        name: "Pizza Prosciutto e Funghi",
        category: "Пицца",
        price: "1300",
        weight: "360 г",
        description: "Пицца с ветчиной и шампиньонами на нежном тесте",
        ingredients: JSON.stringify([
          "Тесто",
          "Томатный соус",
          "Моцарелла",
          "Ветчина",
          "Шампиньоны",
        ]),
      },
      {
        id: "pizza-5",
        name: "Pizza Diavola",
        category: "Пицца",
        price: "1350",
        weight: "370 г",
        description: "Острая пицца с салями, перцем чили и моцареллой",
        ingredients: JSON.stringify([
          "Тесто",
          "Томатный соус",
          "Моцарелла",
          "Салями",
          "Перец чили",
        ]),
      },
      {
        id: "pasta-1",
        name: "Espaguetis con vongole",
        category: "Пасты",
        price: "1500",
        weight: "320 г",
        description:
          "Паста со свежими моллюсками в легком соусе с чесноком и белым вином",
        ingredients: JSON.stringify([
          "Спагетти",
          "Моллюски",
          "Чеснок",
          "Белое вино",
          "Петрушка",
        ]),
      },
      {
        id: "pasta-2",
        name: "Fettuccine Alfredo",
        category: "Пасты",
        price: "1100",
        weight: "350 г",
        description: "Паста феттучини в сливочном соусе с пармезаном",
        ingredients: JSON.stringify([
          "Феттучини",
          "Сливочный соус",
          "Пармезан",
          "Масло",
        ]),
      },
      {
        id: "pasta-3",
        name: "Penne all'arrabbiata",
        category: "Пасты",
        price: "950",
        weight: "300 г",
        description: "Острая паста пенне с томатным соусом и перцем чили",
        ingredients: JSON.stringify([
          "Пенне",
          "Томатный соус",
          "Чеснок",
          "Перец чили",
          "Петрушка",
        ]),
      },
      {
        id: "pasta-4",
        name: "Lasagne al forno",
        category: "Пасты",
        price: "1600",
        weight: "400 г",
        description: "Классическая лазанья с мясным соусом, бешамель и сыром",
        ingredients: JSON.stringify([
          "Листы лазаньи",
          "Мясной соус",
          "Бешамель",
          "Моцарелла",
          "Пармезан",
        ]),
      },
      {
        id: "pasta-5",
        name: "Carbonara",
        category: "Пасты",
        price: "1300",
        weight: "330 г",
        description: "Паста карбонара с беконом, яйцом и пармезаном",
        ingredients: JSON.stringify([
          "Спагетти",
          "Бекон",
          "Яйцо",
          "Пармезан",
          "Черный перец",
        ]),
      },
      {
        id: "hot-1",
        name: "Risoto con setas",
        category: "Горячие блюда",
        price: "1200",
        weight: "400 г",
        description: "Кремовое рисовое блюдо с лесными грибами и пармезаном",
        ingredients: JSON.stringify([
          "Рис арборио",
          "Грибы",
          "Пармезан",
          "Белое вино",
          "Лук",
        ]),
      },
      {
        id: "hot-2",
        name: "Osso Buco",
        category: "Горячие блюда",
        price: "1800",
        weight: "450 г",
        description: "Тушеная телячья голень с овощами и белым вином",
        ingredients: JSON.stringify([
          "Телячья голень",
          "Морковь",
          "Сельдерей",
          "Лук",
          "Белое вино",
        ]),
      },
      {
        id: "hot-3",
        name: "Saltimbocca alla Romana",
        category: "Горячие блюда",
        price: "1500",
        weight: "300 г",
        description: "Телятина с прошутто и шалфеем",
        ingredients: JSON.stringify([
          "Телятина",
          "Прошутто",
          "Шалфей",
          "Белое вино",
          "Масло",
        ]),
      },
      {
        id: "hot-4",
        name: "Pollo alla Parmigiana",
        category: "Горячие блюда",
        price: "1100",
        weight: "350 г",
        description:
          "Куриная грудка в панировке с томатным соусом и моцареллой",
        ingredients: JSON.stringify([
          "Куриная грудка",
          "Панировка",
          "Томатный соус",
          "Моцарелла",
          "Пармезан",
        ]),
      },
      {
        id: "drink-1",
        name: "Espresso",
        category: "Напитки",
        price: "200",
        weight: "30 мл",
        description: "Классический итальянский эспрессо",
      },
      {
        id: "drink-2",
        name: "Cappuccino",
        category: "Напитки",
        price: "350",
        weight: "200 мл",
        description: "Эспрессо с молочной пеной",
      },
      {
        id: "drink-3",
        name: "Latte",
        category: "Напитки",
        price: "380",
        weight: "250 мл",
        description: "Эспрессо с молоком",
      },
      {
        id: "drink-4",
        name: "Fresh orange juice",
        category: "Напитки",
        price: "450",
        weight: "250 мл",
        description: "Свежевыжатый апельсиновый сок",
      },
      {
        id: "drink-5",
        name: "Limonata",
        category: "Напитки",
        price: "400",
        weight: "300 мл",
        description: "Освежающий лимонад",
      },
      {
        id: "drink-6",
        name: "Байкал",
        category: "Напитки",
        price: "250",
        weight: "500 мл",
        description: "Негазированная вода",
      },
      {
        id: "alcohol-1",
        name: "Chianti Classico",
        category: "Алкоголь",
        price: "3500",
        weight: "750 мл",
        description: "Красное вино из Тосканы",
      },
      {
        id: "alcohol-2",
        name: "Prosecco",
        category: "Алкоголь",
        price: "2800",
        weight: "750 мл",
        description: "Игристое белое вино",
      },
      {
        id: "alcohol-3",
        name: "Negroni",
        category: "Алкоголь",
        price: "600",
        weight: "100 мл",
        description: "Классический коктейль",
      },
      {
        id: "alcohol-4",
        name: "Aperol Spritz",
        category: "Алкоголь",
        price: "550",
        weight: "200 мл",
        description: "Освежающий коктейль",
      },
      {
        id: "alcohol-5",
        name: "Limoncello",
        category: "Алкоголь",
        price: "400",
        weight: "50 мл",
        description: "Итальянский лимонный ликер",
      },
      {
        id: "dessert-1",
        name: "Waffle belgi con gelato",
        category: "Десерты",
        price: "800",
        weight: "250 г",
        description: "Бельгийские вафли с мороженым",
      },
      {
        id: "dessert-2",
        name: "Tiramisù",
        category: "Десерты",
        price: "900",
        weight: "200 г",
        description: "Классический итальянский десерт",
      },
      {
        id: "dessert-3",
        name: "Cheesecake",
        category: "Десерты",
        price: "850",
        weight: "220 г",
        description: "Нежный чизкейк",
      },
      {
        id: "dessert-4",
        name: "Panna Cotta",
        category: "Десерты",
        price: "750",
        weight: "180 г",
        description: "Нежный десерт с ванилью",
      },
      {
        id: "dessert-5",
        name: "Gelato",
        category: "Десерты",
        price: "450",
        weight: "150 г",
        description: "Итальянское мороженое",
      },
    ];

    const insertDish = db.prepare(`
      INSERT INTO dishes (id, name, category, price, weight, description, ingredients)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const insertMany = db.transaction((items) => {
      for (const item of items) {
        insertDish.run(
          item.id,
          item.name,
          item.category,
          item.price,
          item.weight,
          item.description,
          item.ingredients || null
        );
      }
    });

    insertMany(menuItems);
  }
} catch (error) {
}

try {
  db.exec(`DROP TABLE IF EXISTS client`);
} catch (error) {}

db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    table_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    guests INTEGER NOT NULL,
    phone TEXT,
    notes TEXT,
    orders TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL,
    seat_number INTEGER NOT NULL,
    item_id TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
  )
`);

try {
  const tableInfo = db.prepare("PRAGMA table_info(bookings)").all();
  const hasClientId = tableInfo.some((col) => col.name === "client_id");
  const hasUserId = tableInfo.some((col) => col.name === "user_id");
  const hasTableId = tableInfo.some((col) => col.name === "table_id");
  
  if (hasClientId && !hasUserId) {
    db.exec(`
      CREATE TABLE IF NOT EXISTS bookings_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        table_id INTEGER NOT NULL DEFAULT 1,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        guests INTEGER NOT NULL,
        phone TEXT,
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    db.exec(`
      INSERT INTO bookings_new (id, user_id, table_id, date, time, guests, phone, notes, created_at)
      SELECT id, client_id, COALESCE(table_id, 1), date, time, guests, phone, notes, created_at
      FROM bookings
    `);
    
    db.exec(`DROP TABLE bookings`);
    db.exec(`ALTER TABLE bookings_new RENAME TO bookings`);
  } else if (!hasTableId) {
    db.exec(
      `ALTER TABLE bookings ADD COLUMN table_id INTEGER NOT NULL DEFAULT 1`
    );
  }
  
  const hasOrders = tableInfo.some((col) => col.name === "orders");
  if (!hasOrders) {
    try {
      db.exec(`ALTER TABLE bookings ADD COLUMN orders TEXT`);
    } catch (error) {
    }
  }
} catch (error) {
}

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Токен доступа отсутствует' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Недействительный токен' });
    }
    req.user = user;
    next();
  });
};

app.post("/api/register", async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: "Все поля обязательны" });
    }

    const trimmedEmail = String(email).trim();
    const inputPassword = String(password);
    const trimmedName = String(name).trim();
    const trimmedPhone = phone ? String(phone).trim().replace(/\s+/g, '') : null;

    if (!trimmedEmail || !inputPassword || !trimmedName) {
      return res.status(400).json({ error: "Все поля обязательны" });
    }

    const hashedPassword = await bcrypt.hash(inputPassword, 10);

    try {
      const result = db
        .prepare("INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)")
        .run(trimmedEmail, hashedPassword, trimmedName, trimmedPhone);

      const token = jwt.sign(
        { id: result.lastInsertRowid, email: trimmedEmail },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        id: result.lastInsertRowid,
        email: trimmedEmail,
        name: trimmedName,
        token,
      });
    } catch (error) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return res
          .status(400)
          .json({ error: "Пользователь с таким email уже существует" });
      }
      throw error;
    }
  } catch (error) {
    res.status(500).json({ error: "Ошибка при регистрации" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email и пароль обязательны" });
    }

    const trimmedEmail = String(email).trim();
    const inputPassword = String(password);

    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(trimmedEmail);

    if (!user) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    const hashPassword = (password) => {
      if (!password || typeof password !== 'string') {
        return '';
      }
      let hash = BigInt(0);
      for (let i = 0; i < password.length; i++) {
        const charCode = BigInt(password.charCodeAt(i));
        const multiplier = BigInt(i + 1);
        hash = hash + charCode * multiplier;
      }
      return hash.toString();
    };

    const hashPasswordOld = (password) => {
      if (!password || typeof password !== 'string') {
        return '';
      }
      let hash = 0;
      for (let i = 0; i < password.length; i++) {
        hash = hash + password.charCodeAt(i) * (i + 1);
      }
      return String(hash);
    };

    let passwordValid = false;

    if (user.password.startsWith('$2')) {
      passwordValid = await bcrypt.compare(inputPassword, user.password);
    } else {
      const hashedPassword = hashPassword(inputPassword);
      const hashedPasswordOld = hashPasswordOld(inputPassword);
      const storedPassword = String(user.password || '');
      passwordValid = storedPassword === hashedPassword || storedPassword === hashedPasswordOld;
    }

    if (!passwordValid) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      token,
    });
  } catch (error) {
    res.status(500).json({ error: "Ошибка при входе" });
  }
});

app.post("/api/bookings", authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { tableId, date, time, guests, phone, notes, orders } = req.body;

    if (!tableId || !date || !time || !guests) {
      return res
        .status(400)
        .json({ error: "Все обязательные поля должны быть заполнены" });
    }

    const existingBooking = db
      .prepare(
        "SELECT * FROM bookings WHERE table_id = ? AND date = ? AND time = ?"
      )
      .get(tableId, date, time);

    if (existingBooking) {
      return res
        .status(400)
        .json({ error: "Этот стол уже забронирован на выбранное время" });
    }

    const ordersJson = orders ? JSON.stringify(orders) : null;
    const result = db
      .prepare(
        "INSERT INTO bookings (user_id, table_id, date, time, guests, phone, notes, orders) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
      )
      .run(
        userId,
        tableId,
        date,
        time,
        guests,
        phone || null,
        notes || null,
        ordersJson
      );

    const bookingId = result.lastInsertRowid;

    if (orders && Array.isArray(orders)) {
      for (let i = 0; i < orders.length; i++) {
        const seatOrder = orders[i];
        if (seatOrder.dishes && Array.isArray(seatOrder.dishes)) {
          for (let j = 0; j < seatOrder.dishes.length; j++) {
            const dish = seatOrder.dishes[j];
            const itemId = dish.itemId || dish.menuItemId;
            if (itemId && dish.quantity) {
              try {
                db.prepare(
                  "INSERT INTO order_items (booking_id, seat_number, item_id, quantity) VALUES (?, ?, ?, ?)"
                ).run(bookingId, seatOrder.seatNumber, itemId, dish.quantity);
              } catch (orderError) {
              }
            }
          }
        }
      }
    }

    res.json({
      id: bookingId,
      userId,
      tableId,
      date,
      time,
      guests,
      phone,
      notes,
      orders,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Ошибка при создании бронирования: " + error.message });
  }
});

app.get("/api/bookings/user/:userId", authenticateToken, (req, res) => {
  const { userId } = req.params;
  const tokenUserId = req.user.id;

  if (parseInt(userId) !== tokenUserId) {
    return res.status(403).json({ error: "Доступ запрещен" });
  }

  const bookings = db
    .prepare(
      "SELECT * FROM bookings WHERE user_id = ? ORDER BY date DESC, time DESC"
    )
    .all(userId);
  res.json(bookings);
});

app.delete("/api/bookings/:bookingId", authenticateToken, (req, res) => {
  try {
    const { bookingId } = req.params;
    const id = parseInt(bookingId, 10);
    const userId = req.user.id;
    
    if (isNaN(id)) {
      return res.status(400).json({ error: "Неверный ID бронирования" });
    }
    
    const booking = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id);
    
    if (!booking) {
      return res.status(404).json({ error: "Бронирование не найдено" });
    }

    if (booking.user_id !== userId) {
      return res.status(403).json({ error: "Доступ запрещен" });
    }

    try {
      try {
        const deleteOrderItems = db.prepare(
          "DELETE FROM order_items WHERE booking_id = ?"
        );
        deleteOrderItems.run(id);
      } catch (orderItemsError) {
      }

      const deleteBooking = db.prepare("DELETE FROM bookings WHERE id = ?");
      const bookingResult = deleteBooking.run(id);
      
      if (bookingResult.changes === 0) {
        return res
          .status(500)
          .json({ error: "Не удалось удалить бронирование" });
      }

      const verifyDeleted = db
        .prepare("SELECT * FROM bookings WHERE id = ?")
        .get(id);
      if (verifyDeleted) {
        return res
          .status(500)
          .json({ error: "Бронирование не было удалено из базы данных" });
      }

      res.json({
        success: true,
        message: "Бронирование отменено",
        deletedId: id,
      });
    } catch (deleteError) {
      throw deleteError;
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res
      .status(500)
      .json({ error: "Ошибка при отмене бронирования: " + errorMessage });
  }
});

app.get("/api/bookings/occupied", (req, res) => {
  try {
    const { date } = req.query;

    let query = "SELECT DISTINCT table_id FROM bookings WHERE 1=1";
    const params = [];
    
    if (date) {
      query += " AND date = ?";
      params.push(date);
    } else {
      const today = new Date().toISOString().split("T")[0];
      query += " AND date >= ?";
      params.push(today);
    }

    const bookings = db.prepare(query).all(...params);
    const tableIds = bookings.map((b) => b.table_id);

    res.json({ tableIds });
  } catch (error) {
    res.status(500).json({ error: "Ошибка при получении занятых столов" });
  }
});

app.get("/api/dishes", (req, res) => {
  const { category } = req.query;
  let query = "SELECT * FROM dishes";
  const params = [];

  if (category) {
    query += " WHERE category = ?";
    params.push(category);
  }

  query += " ORDER BY category, name";

  const dishes = db.prepare(query).all(...params);

    const dishesWithParsedIngredients = dishes.map((dish) => ({
      ...dish,
      ingredients: dish.ingredients ? JSON.parse(dish.ingredients) : null,
    }));

  res.json({ dishes: dishesWithParsedIngredients });
});

app.get("/api/dishes/:dishId", (req, res) => {
  try {
    const { dishId } = req.params;
    const dish = db.prepare("SELECT * FROM dishes WHERE id = ?").get(dishId);

    if (!dish) {
      return res.status(404).json({ error: "Блюдо не найдено" });
    }

    const dishWithParsedIngredients = {
      ...dish,
      ingredients: dish.ingredients ? JSON.parse(dish.ingredients) : null,
    };

    res.json(dishWithParsedIngredients);
  } catch (error) {
    res.status(500).json({ error: "Ошибка при получении блюда" });
  }
});

app.get("/api/users/:userId/favorites", authenticateToken, (req, res) => {
  const { userId } = req.params;
  const tokenUserId = req.user.id;

  if (parseInt(userId) !== tokenUserId) {
    return res.status(403).json({ error: "Доступ запрещен" });
  }

  const favorites = db
    .prepare(
      `
      SELECT d.* FROM dishes d
      INNER JOIN user_favorites uf ON d.id = uf.dish_id
      WHERE uf.user_id = ?
      ORDER BY uf.created_at DESC
    `
    )
    .all(userId);

  const dishIds = favorites.map((d) => d.id);
  res.json({ favorites: dishIds, dishes: favorites });
});

app.post("/api/users/:userId/favorites", authenticateToken, (req, res) => {
  try {
    const { userId } = req.params;
    const tokenUserId = req.user.id;
    const { dishId } = req.body;

    if (parseInt(userId) !== tokenUserId) {
      return res.status(403).json({ error: "Доступ запрещен" });
    }

    if (!dishId) {
      return res.status(400).json({ error: "ID блюда обязателен" });
    }

    const dish = db.prepare("SELECT id FROM dishes WHERE id = ?").get(dishId);
    if (!dish) {
      return res.status(404).json({ error: "Блюдо не найдено" });
    }

    try {
      db.prepare(
        "INSERT INTO user_favorites (user_id, dish_id) VALUES (?, ?)"
      ).run(userId, dishId);

      const favorites = db
        .prepare(
          `
        SELECT d.* FROM dishes d
        INNER JOIN user_favorites uf ON d.id = uf.dish_id
        WHERE uf.user_id = ?
        ORDER BY uf.created_at DESC
      `
        )
        .all(userId);

      const dishIds = favorites.map((d) => d.id);
      res.json({ favorites: dishIds, dishes: favorites });
    } catch (error) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        const favorites = db
          .prepare(
            `
          SELECT d.* FROM dishes d
          INNER JOIN user_favorites uf ON d.id = uf.dish_id
          WHERE uf.user_id = ?
          ORDER BY uf.created_at DESC
        `
          )
          .all(userId);

        const dishIds = favorites.map((d) => d.id);
        res.json({ favorites: dishIds, dishes: favorites });
      } else {
        throw error;
      }
    }
  } catch (error) {
    res.status(500).json({ error: "Ошибка при добавлении в избранное" });
  }
});

app.delete("/api/users/:userId/favorites/:dishId", authenticateToken, (req, res) => {
  const { userId, dishId } = req.params;
  const tokenUserId = req.user.id;

  if (parseInt(userId) !== tokenUserId) {
    return res.status(403).json({ error: "Доступ запрещен" });
  }

  db.prepare(
    "DELETE FROM user_favorites WHERE user_id = ? AND dish_id = ?"
  ).run(userId, dishId);

  const favorites = db
    .prepare(
      `
      SELECT d.* FROM dishes d
      INNER JOIN user_favorites uf ON d.id = uf.dish_id
      WHERE uf.user_id = ?
      ORDER BY uf.created_at DESC
    `
    )
    .all(userId);

  const dishIds = favorites.map((d) => d.id);
  res.json({ favorites: dishIds, dishes: favorites });
});

app.listen(PORT, () => {
});
