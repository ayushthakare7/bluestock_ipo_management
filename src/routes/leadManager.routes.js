const express = require("express");

const router = express.Router();

const leadManagerController = require("../controllers/leadManager.controller");

router.post("/", leadManagerController.createLeadManager);

router.get("/", leadManagerController.getAllLeadManagers);

router.get("/:id", leadManagerController.getLeadManagerById);

router.patch("/:id", leadManagerController.updateLeadManager);

router.delete("/:id", leadManagerController.deleteLeadManager);

module.exports = router;