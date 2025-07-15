import express from "express";
import {controllerShorten} from '../controllers/controller.shorten.js'

const router = express.Router();

router.post('/shorten', controllerShorten)

export { router }