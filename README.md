# Weather API App

React + Vite se bana ek simple weather app jo OpenWeatherMap API use karta hai.

## Setup

### 1) Free API Key lo
- [openweathermap.org/api](https://openweathermap.org/api) pe jao
- Sign up karo (free hai)
- **API keys** tab se apni key copy karo (naya account banane ke 10-15 min baad key active hoti hai)

### 2) API Key add karo
`src/App.jsx` file kholo, ye line dhundo:
```js
const API_KEY = "YOUR_API_KEY_HERE";
```
`YOUR_API_KEY_HERE` ki jagah apni asli key daalo.

### 3) Install aur run karo
```
npm install
npm run dev
```

Terminal mein jo link milega (jaise `http://localhost:5173/`), usko browser mein kholo.

## Kaise use karo
City ka naam type karo (jaise "Delhi", "Mumbai", "London") aur **Search** dabao — current temperature, weather description, humidity, aur wind speed dikhega.

## Deploy karna ho toh
Vercel ya Netlify pe deploy kar sakte ho — bas Root Directory sahi rakhna (agar isse kisi bade project ke andar rakha hai) aur API key `src/App.jsx` mein pehle se daal dena (ya environment variable use karna).
