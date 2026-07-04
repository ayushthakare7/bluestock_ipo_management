const express = require("express");

const router = express.Router();

const ipoController = require("../controllers/ipo.controller");

router.post("/", ipoController.createIPO);

router.get("/", ipoController.getAllIPOs);

router.get("/:id", ipoController.getIPOById);

router.patch("/:id", ipoController.updateIPO);

router.delete("/:id", ipoController.deleteIPO);

module.exports = router;