const { body } = require("express-validator");

exports.createCompanyValidator = [

    body("name")
        .notEmpty()
        .withMessage("Company name is required"),

    body("logo")
        .notEmpty()
        .withMessage("Logo is required"),

    body("description")
        .notEmpty()
        .withMessage("Description is required"),

    body("sector")
        .notEmpty()
        .withMessage("Sector is required")

];