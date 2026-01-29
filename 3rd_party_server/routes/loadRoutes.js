import express from "express";
import { getLoads, createLoads } from "../controllers/loadController.js";

const loadRouter = express.Router();

loadRouter.get("/get", getLoads);
loadRouter.post("/create", createLoads);

export default loadRouter;
