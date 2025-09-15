import express from "express";
import { getAllpersonagens, getPersonagensById, createPersonagens, deletePersonagens, updatePersonagem } from "./../controllers/personagensControllers.js";

const router = express.Router();

router.get("/", getAllpersonagens);
router.get("/:id", getPersonagensById);
router.post("/", createPersonagens);
router.delete("/:id", deletePersonagens);
router.put("/:id", updatePersonagem)

export default router;