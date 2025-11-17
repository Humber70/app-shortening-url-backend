import express from "express";
import {controllerShorten} from '../controllers/controller.shorten.js'
import { validateUrl } from "../middleware/validateUrl.js";

const router = express.Router();

router.post('/shorten', validateUrl, controllerShorten)

export { router }