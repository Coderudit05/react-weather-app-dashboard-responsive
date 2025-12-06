import WeatherProvider from "./context/WeatherContext";
import ThemeProvider from "./context/ThemeContext";

import Home from "./pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <WeatherProvider>
        <Home />
      </WeatherProvider>
    </ThemeProvider>
  );
}
