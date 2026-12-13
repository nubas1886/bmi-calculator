const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const PORT = 3000;

// Middleware для чтения данных из POST-формы (req.body)
app.use(express.urlencoded({ extended: true }));

// Middleware для подключения CSS из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Подключение маршрутов
app.use('/', bmiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});