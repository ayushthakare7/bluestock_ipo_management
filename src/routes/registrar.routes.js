const express = require("express");

const router = express.Router();

const registrarController = require("../controllers/registrar.controller");

router.post("/", registrarController.createRegistrar);

router.get("/", registrarController.getAllRegistrars);

router.get("/:id", registrarController.getRegistrarById);

router.patch("/:id", registrarController.updateRegistrar);

router.delete("/:id", registrarController.deleteRegistrar);

module.exports = router;