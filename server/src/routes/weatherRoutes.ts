import { Router } from "express";
import { currentWeather, forecastByCity, forecastByLocation } from "../controllers/weatherController.js";
import { cityQuerySchema, locationQuerySchema, validateQuery } from "../middleware/validate.js";

const router = Router();

router.get("/current", validateQuery(cityQuerySchema), currentWeather);
router.get("/forecast", validateQuery(cityQuerySchema), forecastByCity);
router.get("/location", validateQuery(locationQuerySchema), forecastByLocation);

export default router;
