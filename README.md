# 🌤️ Klima - Weather Forecast

A modern weather forecast web application focused on user experience, performance, and clean architecture. **Klima** allows users to quickly check the current weather and upcoming forecasts in an intuitive way.

---

## 📸 Preview

<!-- Add a screenshot or GIF here -->

<!-- ![Project Preview](./preview.png) -->

---

## 🚀 Features

* 🔍 Real-time city search
* 🌡️ Current weather display
* 📅 Multi-day forecast
* ⏳ Loading states
* ❌ Error handling (city not found, API errors, etc.)
* 📱 Fully responsive design (mobile & desktop)

---

## 🛠️ Tech Stack

* **React**
* **TypeScript**
* **Vite**
* **CSS / Tailwind / Styled Components** *(adjust based on your project)*
* **Weather API** *(e.g., OpenWeather, WeatherAPI, etc.)*

---

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── SearchBar.tsx
│   ├── CurrentWeather.tsx
│   ├── WeeklyForecast.tsx
│   ├── Loading.tsx
│   └── ErrorMessage.tsx
│
├── hooks/
│   └── useWeather.ts
│
├── lib/
│   └── weatherService.ts
│
├── App.tsx
└── main.tsx
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Lucas-Cason/Klima.git
```

### 2. Navigate to the project folder

```bash
cd Klima
```

### 3. Install dependencies

```bash
npm install
```

or

```bash
bun install
```

### 4. Run the project

```bash
npm run dev
```

---

## 🔑 Environment Variables

If you're using a weather API, create a `.env` file in the root:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

---

## 📌 Future Improvements

* 🌎 Automatic location detection
* ⭐ Favorite cities
* 🌙 Dark/Light mode
* 📊 More weather details (humidity, wind, pressure)
* 📡 Request caching for better performance

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by **Lucas Eduardo Cason** 🚀
