import axios from "axios"; // Importing the axios library for making HTTP requests

// Creating an axios instance with a base URL and default headers

const api = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5/",
  timeout: 5000, // timeout ham esliye lagaya hai taki request zyada der na ruk jaye
});

// Exporting the axios instance for use in other parts of the application

export default api;