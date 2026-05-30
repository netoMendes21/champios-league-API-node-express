import { Router } from "express";
import * as PlayerController from "./controllers/players-controller";
import * as ClubsController from "./controllers/clubs-controller";

const router = Router();
// ROUTES OF PLAYERS
//GET
router.get("/players", PlayerController.getPlayer);

router.get("/players/:id", PlayerController.getPlayerById);

// POST
router.post("/players", PlayerController.createPlayer);

// DELETE
router.delete("/players/:id", PlayerController.deletePlayer);

// PATCH
router.patch("/players/:id", PlayerController.updatePlayer);

//ROUTES OF CLUBS

//GETS
router.get("/clubs", ClubsController.getClubs);

export default router;
