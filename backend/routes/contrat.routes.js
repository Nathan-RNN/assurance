const express = require("express");
const {
  createContract,
  getContracts,
  getContract,
  deleteContract,
  updateContract,
} = require("../controllers/contrat.controllers");

const router = express.Router();

//GET all contract
router.get("/liste-contrats", getContracts);

//GET a single contract
router.get("/contrat/:id", getContract);

//POST a new contract
router.post("/nouveau-contrat", createContract);

//DELETE a contract
router.delete("/supprimer/:id", deleteContract);

//PATCH a contract
router.patch("/modifier/:id", updateContract);

module.exports = router;
