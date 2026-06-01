const Contrat = require("../models/Contrat");
const mongoose = require("mongoose");

//get all contracts
const getContracts = async (req, res) => {
  const contracts = await Contrat.find().sort({ createdAt: -1 });

  res.status(200).json(contracts);
};

//get a single contract
const getContract = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ erreur: "Aucun contrat trouvé" });
  }

  const contract = await Contrat.findById(id);

  if (!contract) {
    return res.status(404).json({ erreur: "Aucun contrat trouvé" });
  }

  res.status(200).json(contract);
};

//create new contract
const createContract = async (req, res) => {
  try {
    const contrat = await Contrat.create(req.body);
    res.status(200).json(contrat);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

//delete a contract
const deleteContract = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ erreur: "Aucun contrat trouvé" });
  }

  const contract = await Contrat.findOneAndDelete({ _id: id });

  if (!contract) {
    return res.status(400).json({ erreur: "Aucun contrat trouvé" });
  }

  res.status(200).json(contract);
};

//update a contract
const updateContract = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ erreur: "Aucun contrat trouvé" });
  }

  const contract = await Contrat.findOneAndUpdate({ _id: id }, { ...req.body });

  if (!contract) {
    return res.status(400).json({ erreur: "Aucun contrat trouvé" });
  }

  res.status(200).json(contract);
};

module.exports = {
  getContracts,
  getContract,
  createContract,
  deleteContract,
  updateContract,
};
