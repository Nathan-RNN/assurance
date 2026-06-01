const mongoose = require("mongoose");

const contratSchema = mongoose.Schema(
  {
    numPoliceAUTO: { type: String, required: true },
    numOrdreAUTO: { type: String, required: true },
    numPoliceAFP: { type: String, required: true },
    numOrdreAFP: { type: String, required: true },
    production: { type: Number, required: true },
    faritany: { type: String, required: true },
    agenceDe: { type: String, required: true },
    dateEffet: { type: Date, default: Date.now },
    A: { type: String, required: true },
    dateExpiration: { type: Date, required: true },
    dateDeRattachement: { type: Date, default: Date.now },
    numAssure: { type: String, required: true },
    nomComplet: { type: String, required: true },
    professionAdresse: { type: String, required: true },

    numMoteur: { type: String, required: true },
    marqueType: { type: String, required: true },
    numSerie: { type: String, required: true },
    carrosserie: { type: String, required: true },
    cv: { type: Number, required: true },
    sourceEnergie: {
      type: String,
      enum: ["Essence", "Gasoil"],
      required: true,
    },
    dateCirculation: { type: Date, required: true },
    poidTotal: { type: Number, required: true },
    nbrPlace: { type: Number, required: true },
    usage: { type: Number, required: true },
    tarif: { type: Number, required: true },
    isChecked: { type: Boolean },
    organisme: { type: String },
    numPoliceOrganisme: { type: String },

    respCivile: {
      type: Number,
      enum: [1, 3],
    },
    dommages: {
      type: Number,
      enum: [0, 1],
    },
    incendie: {
      type: Number,
      enum: [0, 1],
    },
    vol: {
      type: Number,
      enum: [0, 1],
    },
    franchise: {
      type: Number,
      enum: [0, 1],
    },
    privation: {
      type: Number,
      enum: [0, 1],
    },
    brisGlace: {
      type: Number,
      enum: [0, 1],
    },
    phenNat: {
      type: Number,
      enum: [0, 1],
    },
    GEMP: {
      type: Number,
      enum: [0, 1],
    },
    AccHorsSerie: {
      type: Number,
      enum: [0, 1],
    },
    passClandest: {
      type: Number,
      enum: [0, 1],
    },
    rec: {
      type: Number,
      enum: [1, 3],
    },
    AFP: {
      type: Number,
      enum: [1, 3],
    },
    dommagePneu: {
      type: Number,
      enum: [0, 1],
    },
    remorque: {
      type: Number,
      enum: [0, 1],
    },
    prixDommages: {
      type: Number,
    },
    prixIncendie: {
      type: Number,
    },
    prixVol: {
      type: Number,
    },
    prixFranchise: {
      type: Number,
    },
    prixPrivation: {
      type: Number,
    },
    prixBrisGlace: {
      type: Number,
    },
    autre1: {
      type: Number,
    },
    autre2: {
      type: Number,
    },
    autre3: {
      type: Number,
    },
    autre4: {
      type: Number,
    },
    autre5: {
      type: Number,
    },
    accessoiresHS: {
      type: String,
    },
    deces: {
      type: Number,
    },
    infirmPerm: {
      type: Number,
    },
    fraisTraitement: {
      type: Number,
    },

    dateVistiteTech: { type: Date, required: true },
    dateFinVistiteTech: { type: Date, required: true },
    numVignette: { type: String, required: true },
    numAttestation: { type: String, required: true },
    numVignettePatente: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("contrat", contratSchema);
