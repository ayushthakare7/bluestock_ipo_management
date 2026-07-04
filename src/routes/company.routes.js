const express = require("express");

const router = express.Router();

const {
    createCompanyValidator
} = require("../validators/company.validator");

const validate = require("../middlewares/validation.middleware");

const companyController = require("../controllers/company.controller");



router.post(
    "/",
    createCompanyValidator,
    validate,
    companyController.createCompany
);

router.get("/", companyController.getAllCompanies);

router.get("/:id", companyController.getCompanyById);

router.patch("/:id", companyController.updateCompany);

router.delete("/:id", companyController.deleteCompany);

module.exports = router;