const express = require('express');
const router = express.Router();

// Вспомогательная функция для генерации HTML-страницы
function renderPage(resultHtml = '') {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>BMI Calculator</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <main class="container">
        <h1>BMI Calculator</h1>
        <form action="/calculate-bmi" method="POST" id="bmiForm">
          <div class="form-group">
            <label for="weight">Weight (kg):</label>
            <input type="number" id="weight" name="weight" step="0.1" min="0.1" placeholder="e.g. 70" required />
          </div>
          <div class="form-group">
            <label for="height">Height (m):</label>
            <input type="number" id="height" name="height" step="0.01" min="0.1" placeholder="e.g. 1.75" required />
          </div>
          <button type="submit">Calculate BMI</button>
        </form>
        ${resultHtml}
      </main>

      <script>
        // Клиентская проверка на положительные числа
        document.getElementById('bmiForm').addEventListener('submit', function (e) {
          const weight = parseFloat(document.getElementById('weight').value);
          const height = parseFloat(document.getElementById('height').value);
          if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            e.preventDefault();
            alert('Please enter positive numbers for both weight and height.');
          }
        });
      </script>
    </body>
    </html>
  `;
}

// Маршрут GET /: отображение формы
router.get('/', (req, res) => {
  res.send(renderPage());
});

// Маршрут POST /calculate-bmi: расчёт и вывод результата
router.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  // Серверная валидация
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    const errorHtml = `
      <div class="result error">
        Invalid input. Weight and height must be positive numbers.
      </div>
    `;
    return res.status(400).send(renderPage(errorHtml));
  }

  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(2);

  let category = '';
  let statusClass = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    statusClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    statusClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    statusClass = 'overweight';
  } else {
    category = 'Obese';
    statusClass = 'obese';
  }

  const resultHtml = `
    <div class="result ${statusClass}">
      <p>Your BMI is <strong>${roundedBmi}</strong></p>
      <p>Category: <strong>${category}</strong></p>
    </div>
  `;

  res.send(renderPage(resultHtml));
});

module.exports = router;