import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Stepper,
  Step,
  Button,
  Input,
  Select,
  Option,
  Checkbox,
  Typography,
  Textarea,
  Spinner,
  Alert,
} from "@material-tailwind/react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  CreditCardIcon,
  IdentificationIcon,
  InformationCircleIcon,
  TruckIcon,
} from "@heroicons/react/24/solid";
import { updateContract } from "../api/contractsApi";

const convertForEdit = (d) => {
  const date = new Date(d);
  const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
  return formattedDate;
};

export default function EditContract() {
  const { id } = useParams();
  const {
    isLoading,
    isError,
    error,
    data: contrat,
  } = useQuery(["contract", id], async () => {
    const response = await axios.get(
      `http://localhost:4000/contrats/contrat/${id}`
    );
    return response.data;
  });

  const navigate = useNavigate();

  const schema = yup.object().shape({
    numPoliceAUTO: yup.string().required("Ce champ est obligatoire"),
    numOrdreAUTO: yup.string().required("Ce champ est obligatoire"),
    numPoliceAFP: yup.string().required("Ce champ est obligatoire"),
    numOrdreAFP: yup.string().required("Ce champ est obligatoire"),
    production: yup.number().required("Ce champ est obligatoire"),
    faritany: yup.string().required("Ce champ est obligatoire"),
    agenceDe: yup.string().required("Ce champ est obligatoire"),
    dateEffet: yup.string().required("Ce champ est obligatoire"),
    A: yup.string().required("Ce champ est obligatoire"),
    dateExpiration: yup.string().required("Ce champ est obligatoire"),
    dateDeRattachement: yup.string().required("Ce champ est obligatoire"),
    numAssure: yup.string().required("Ce champ est obligatoire"),
    nomComplet: yup.string().required("Ce champ est obligatoire"),
    professionAdresse: yup.string().required("Ce champ est obligatoire"),
    numMoteur: yup.string().required("Ce champ est obligatoire"),
    marqueType: yup.string().required("Ce champ est obligatoire"),
    numSerie: yup.string().required("Ce champ est obligatoire"),
    carrosserie: yup.string().required("Ce champ est obligatoire"),
    cv: yup.number().required("Ce champ est obligatoire"),
    dateCirculation: yup.string().required("Ce champ est obligatoire"),
    poidTotal: yup.number().required("Ce champ est obligatoire"),
    nbrPlace: yup.number().required("Ce champ est obligatoire"),
    usage: yup.number().required("Ce champ est obligatoire"),
    tarif: yup.number().required("Ce champ est obligatoire"),
    // prixDommages: yup.number(),
    // prixIncendie: yup.number(),
    // prixVol: yup.number(),
    // prixFranchise: yup.number(),
    // prixPrivation: yup.number(),
    // prixBrisGlace: yup.number(),
    // autre1: yup.number(),
    // autre2: yup.number(),
    // autre3: yup.number(),
    // autre4: yup.number(),
    // autre5: yup.number(),
    // accessoiresHS: yup.string(),
    // deces: yup.number(),
    // infirmPerm: yup.number(),
    // fraisTraitement: yup.number(),
    dateVistiteTech: yup.string().required("Ce champ est obligatoire"),
    dateFinVistiteTech: yup.string().required("Ce champ est obligatoire"),
    numVignette: yup.string().required("Ce champ est obligatoire"),
    numAttestation: yup.string().required("Ce champ est obligatoire"),
    numVignettePatente: yup.string().required("Ce champ est obligatoire"),
  });

  const defaultValues = {
    numPoliceAUTO: contrat?.numPoliceAUTO,
    numOrdreAUTO: contrat?.numOrdreAUTO,
    numPoliceAFP: contrat?.numPoliceAFP,
    numOrdreAFP: contrat?.numOrdreAFP,
    production: contrat?.production,
    faritany: contrat?.faritany,
    agenceDe: contrat?.agenceDe,
    dateEffet: convertForEdit(contrat?.dateEffet),
    A: contrat?.A,
    dateExpiration: convertForEdit(contrat?.dateExpiration),
    dateDeRattachement: convertForEdit(contrat?.dateDeRattachement),
    numAssure: contrat?.numAssure,
    nomComplet: contrat?.nomComplet,
    professionAdresse: contrat?.professionAdresse,
    numMoteur: contrat?.numMoteur,
    marqueType: contrat?.marqueType,
    numSerie: contrat?.numSerie,
    carrosserie: contrat?.carrosserie,
    cv: contrat?.cv,
    sourceEnergie: contrat?.sourceEnergie,
    dateCirculation: convertForEdit(contrat?.dateCirculation),
    poidTotal: contrat?.poidTotal,
    nbrPlace: contrat?.nbrPlace,
    usage: contrat?.usage,
    tarif: contrat?.tarif,
    isChecked: contrat?.isChecked,
    organisme: contrat?.organisme,
    numPoliceOrganisme: contrat?.numPoliceOrganisme,
    respCivile: contrat?.respCivile,
    dommages: contrat?.dommages,
    incendie: contrat?.incendie,
    vol: contrat?.vol,
    franchise: contrat?.franchise,
    privation: contrat?.privation,
    brisGlace: contrat?.brisGlace,
    phenNat: contrat?.phenNat,
    GEMP: contrat?.GEMP,
    passClandest: contrat?.passClandest,
    rec: contrat?.rec,
    AFP: contrat?.AFP,
    remorque: contrat?.remorque,
    prixDommages: contrat?.prixDommages,
    prixIncendie: contrat?.prixIncendie,
    prixVol: contrat?.prixVol,
    prixFranchise: contrat?.prixFranchise,
    prixPrivation: contrat?.prixPrivation,
    respCivile: contrat?.respCivile,
    autre1: contrat?.autre1,
    autre2: contrat?.autre2,
    autre3: contrat?.autre3,
    autre4: contrat?.autre4,
    autre5: contrat?.autre5,
    accessoiresHS: contrat?.accessoiresHS,
    deces: contrat?.deces,
    infirmPerm: contrat?.infirmPerm,
    fraisTraitement: contrat?.fraisTraitement,
    dateVistiteTech: convertForEdit(contrat?.dateVistiteTech),
    dateFinVistiteTech: convertForEdit(contrat?.dateFinVistiteTech),
    numVignette: contrat?.numVignette,
    numAttestation: contrat?.numAttestation,
    numVignettePatente: contrat?.numVignettePatente,
  };

  const {
    register,
    handleSubmit,
    // reset,
    formState: { errors, isSubmitSuccessful },
    setValue,
  } = useForm({
    mode: "onBlur",
    resolver: yupResolver(schema),
    defaultValues: defaultValues,
  });

  // const initialValue=contrat?.isChecked
  console.log(contrat?.isChecked);
  const [isChecked, setIsChecked] = useState();
  const [activeStep, setActiveStep] = useState(0);
  const [isLastStep, setIsLastStep] = useState(false);
  const [isFirstStep, setIsFirstStep] = useState(false);

  const handleNext = () => !isLastStep && setActiveStep((cur) => cur + 1);
  const handlePrev = () => !isFirstStep && setActiveStep((cur) => cur - 1);

  const queryClient = useQueryClient();
  const editMutation = useMutation({
    mutationFn: updateContract,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
    },
  });

  const onSubmit = (data) => {
    try {
      editMutation.mutate(id, { ...data });
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) {
    return <Spinner className="h-12 w-12" />;
  } else if (isError) {
    return <Alert color="red">{error.message}</Alert>;
  } else {
    return (
      <form className="w-full py-4 px-8" onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="border border-gray-400 p-2 rounded-sm">
          <legend className="bg-gray-400 ml-2 px-2 pl-2 pr-60 text-2xl font-bold text-black rounded-sm">
            MODIFIER LE CONTRAT N°{contrat.numAssure}
          </legend>
          <Stepper
            activeStep={activeStep}
            isLastStep={(value) => setIsLastStep(value)}
            isFirstStep={(value) => setIsFirstStep(value)}
          >
            <Step onClick={() => setActiveStep(0)}>
              <IdentificationIcon className="h-6 w-6 text-gray-500" />
            </Step>
            <Step onClick={() => setActiveStep(1)}>
              <TruckIcon className="h-6 w-6 text-gray-500" />
            </Step>
            <Step onClick={() => setActiveStep(2)}>
              <CreditCardIcon className="h-6 w-6 text-gray-500" />
            </Step>
            <Step onClick={() => setActiveStep(2)}>
              <InformationCircleIcon className="h-6 w-6 text-gray-500" />
            </Step>
          </Stepper>
          <div className="flex justify-center items-center gap-4 mx-auto mt-2">
            <div
              className={
                activeStep === 0 ? "showVisibleForm " : "showHiddenForm"
              }
            >
              <h1 className="titleForm px-72">
                RENSEIGNEMENT CONCERNANT LE CLIENT{" "}
                {editMutation.isLoading && (
                  <Spinner color="green" className="h-8 w-8 self-center" />
                )}
              </h1>
              <div className="grid grid-cols-4 md justify-items-center gap-7 mx-3 py-3">
                <Input
                  {...register("numPoliceAUTO")}
                  variant="standard"
                  className="border-dotted"
                  label="N° Police AUTO"
                  error={errors.numPoliceAUTO ? true : false}
                />
                <Input
                  {...register("numOrdreAUTO")}
                  error={errors.numOrdreAUTO ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="N° ordre"
                />
                <Input
                  {...register("numPoliceAFP")}
                  error={errors.numPoliceAFP ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="N° Police A.F.P"
                />
                <Input
                  {...register("numOrdreAFP")}
                  error={errors.numOrdreAFP ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="N° ordre"
                />
                <Input
                  {...register("production")}
                  error={errors.production ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="Production"
                  type="number"
                />
                <Input
                  {...register("faritany")}
                  error={errors.faritany ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="Faritany"
                />
                <div className="w-96 col-span-2">
                  <Input
                    {...register("agenceDe")}
                    error={errors.agenceDe ? true : false}
                    variant="standard"
                    className="border-dotted"
                    label="Agence de"
                  />
                </div>
                <Input
                  {...register("dateEffet")}
                  error={errors.dateEffet ? true : false}
                  label="Date d'effet"
                  type="date"
                />
                <Input
                  {...register("A")}
                  error={errors.A ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="A"
                />
                <Input
                  {...register("dateExpiration")}
                  error={errors.dateExpiration ? true : false}
                  label="Expiration"
                  type="date"
                />
                <Input
                  {...register("dateDeRattachement")}
                  error={errors.dateDeRattachement ? true : false}
                  label="Date de rattachement"
                  type="date"
                />
                <Input
                  {...register("numAssure")}
                  error={errors.numAssure ? true : false}
                  variant="standard"
                  className="border-dotted"
                  label="N° assuré"
                />
                <div className="w-96 col-span-3 justify-self-start">
                  <Input
                    {...register("nomComplet")}
                    error={errors.nomComplet ? true : false}
                    variant="standard"
                    className="border-dotted"
                    label="Nom complet"
                  />
                </div>
                <div className="w-96 col-span-4 justify-self-start">
                  <Input
                    {...register("professionAdresse")}
                    error={errors.professionAdresse ? true : false}
                    variant="standard"
                    className="border-dotted"
                    label="Profession/Adresse"
                  />
                </div>
              </div>
              <div className="flex gap-96">
                <Button onClick={handlePrev} disabled={isFirstStep}>
                  Retour
                </Button>
                <Button onClick={handleNext} disabled={isLastStep}>
                  Suivant
                </Button>
              </div>
            </div>

            <div
              className={
                activeStep === 1 ? "showVisibleForm" : "showHiddenForm"
              }
            >
              <h1 className="titleForm px-52">
                RENSEIGNEMENT CONCERNANT LE VEHICULE A ASSURER
              </h1>
              <div className="grid grid-cols-2 md justify-items-center gap-12 mx-3 py-3">
                <div className="flex flex-col gap-4">
                  <Input
                    error={errors.numMoteur ? true : false}
                    {...register("numMoteur")}
                    variant="standard"
                    className="border-dotted"
                    label="N° Immatriculation ou N° moteur"
                  />
                  <Input
                    error={errors.marqueType ? true : false}
                    {...register("marqueType")}
                    variant="standard"
                    className="border-dotted"
                    label="Marque et type"
                  />
                  <Input
                    error={errors.numSerie ? true : false}
                    {...register("numSerie")}
                    variant="standard"
                    className="border-dotted"
                    label="N° de série"
                  />
                  <Input
                    error={errors.carrosserie ? true : false}
                    {...register("carrosserie")}
                    variant="standard"
                    className="border-dotted"
                    label="Carrosserie"
                  />
                  <div className="flex gap-3">
                    <Input
                      error={errors.cv ? true : false}
                      {...register("cv")}
                      type="number"
                      label="Puissance fiscale(CV)"
                    />
                    <select
                      {...register("sourceEnergie")}
                      className="h-full text-center rounded-md"
                      // label="Source d'énergie"
                      // onChange={(e) => SetSourceDEnergie(e)}
                      // error={errors.sourceEnergie ? true : false}
                    >
                      <option value="" className="bg-gray-400" disabled hidden>
                        Source d'énergie
                      </option>
                      <option name="Essence" value="Essence">
                        Essence
                      </option>
                      <option name="Gasoil" value="Gasoil">
                        Gasoil
                      </option>
                    </select>
                  </div>
                  <Input
                    error={errors.dateCirculation ? true : false}
                    {...register("dateCirculation")}
                    label="Date de première mise en circulation"
                    type="date"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <Input
                    error={errors.poidTotal ? true : false}
                    {...register("poidTotal")}
                    type="number"
                    variant="standard"
                    className="border-dotted"
                    label="Poids total en charge"
                  />
                  <Input
                    error={errors.nbrPlace ? true : false}
                    {...register("nbrPlace")}
                    type="number"
                    variant="standard"
                    className="border-dotted"
                    label="Nombre de places"
                  />
                  <div className="flex gap-3">
                    <Input
                      error={errors.usage ? true : false}
                      {...register("usage")}
                      type="number"
                      label="Usage"
                    />
                    <Input
                      error={errors.tarif ? true : false}
                      {...register("tarif")}
                      type="number"
                      label="Gén. Tarif"
                    />
                  </div>
                  <Checkbox
                    onClick={(e) => setIsChecked(e.target.checked)}
                    label="Avez-vous été assuré au cours des 12 derniers mois?"
                    {...register("isChecked")}
                  />
                  {console.log(isChecked)}
                  {isChecked && (
                    <div className="flex flex-col gap-3">
                      <Input
                        {...register("organisme")}
                        variant="standard"
                        className="border-dotted"
                        label="Organisme d'assurance"
                      />
                      <Input
                        {...register("numPoliceOrganisme")}
                        variant="standard"
                        className="border-dotted"
                        label="N° de police"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-96">
                <Button onClick={handlePrev} disabled={isFirstStep}>
                  Retour
                </Button>
                <Button onClick={handleNext} disabled={isLastStep}>
                  Suivant
                </Button>
              </div>
            </div>

            <div
              className={
                activeStep === 2 ? "showVisibleForm" : "showHiddenForm"
              }
            >
              <h1 className="titleForm px-60">
                GARANTIES DEMANDES ET MONTANT PRIME A PAYER
              </h1>
              <div className="flex gap-10 my-2">
                <div className="flex gap-1">
                  <div className="flex flex-col gap-1">
                    <div className="flex gap-2">
                      <select
                        {...register("respCivile")}
                        className={
                          errors.respCivile &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="1">1</option>
                        <option value="3">3</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Responsabilité civile
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="dommages"
                        {...register("dommages")}
                        className={
                          errors.dommages &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Dommages
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="incendie"
                        {...register("incendie")}
                        className={
                          errors.incendie &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Incendie
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="vol"
                        {...register("vol")}
                        className={
                          errors.vol && "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Vol
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="franchise"
                        {...register("franchise")}
                        className={
                          errors.franchise &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Franchise facultative
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="privation"
                        {...register("privation")}
                        className={
                          errors.privation &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Privation de jouissance
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="brisGlace"
                        {...register("brisGlace")}
                        className={
                          errors.brisGlace &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Bris de glace
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="GEMP"
                        {...register("GEMP")}
                        className={
                          errors.GEMP &&
                          "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                      <Typography className="text-gray-600" variant="h6">
                        G.E.M.P
                      </Typography>
                    </div>
                    <div className="flex gap-2">
                      <select
                        name="rec"
                        {...register("rec")}
                        className={
                          errors.rec && "ring-red-600 ring-1 focus:ring-red-700"
                        }
                      >
                        <option value="1">1</option>
                        <option value="3">3</option>
                      </select>
                      <Typography className="text-gray-600" variant="paragraph">
                        Ind. Dir. et Rec
                      </Typography>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Typography className="text-gray-600" variant="paragraph">
                      (A)Selon Conventions spéciales
                    </Typography>
                    <div className="flex gap-1">
                      <Typography className="text-gray-600">(B)</Typography>
                      <input
                        {...register("prixDommages")}
                        type="number"
                        className={
                          errors.prixDommages
                            ? "border-0 outline-none border-b-2 border-red-800 focus:border-red-700 border-dotted bg-red-200"
                            : "border-0 outline-none border-b-2 border-gray-400 focus:border-black border-dotted bg-gray-200"
                        }
                      />
                      <Typography className="text-gray-600">Ar</Typography>
                    </div>
                    <div className="flex gap-1">
                      <Typography className="text-gray-600">(C)</Typography>
                      <input
                        {...register("prixIncendie")}
                        type="number"
                        className={
                          errors.prixIncendie
                            ? "border-0 outline-none border-b-2 border-red-800 focus:border-red-700 border-dotted bg-red-200"
                            : "border-0 outline-none border-b-2 border-gray-400 focus:border-black border-dotted bg-gray-200"
                        }
                      />
                      <Typography className="text-gray-600">Ar</Typography>
                    </div>
                    <div className="flex gap-1">
                      <Typography className="text-gray-600">(D)</Typography>
                      <input
                        {...register("prixVol")}
                        type="number"
                        className={
                          errors.prixVol
                            ? "border-0 outline-none border-b-2 border-red-800 focus:border-red-700 border-dotted bg-red-200"
                            : "border-0 outline-none border-b-2 border-gray-400 focus:border-black border-dotted bg-gray-200"
                        }
                      />
                      <Typography className="text-gray-600">Ar</Typography>
                    </div>
                    <div className="flex gap-1">
                      <Typography className="invisible">(E)</Typography>
                      <input
                        {...register("prixFranchise")}
                        type="number"
                        className={
                          errors.prixFranchise
                            ? "border-0 outline-none border-b-2 border-red-800 focus:border-red-700 border-dotted bg-red-200"
                            : "border-0 outline-none border-b-2 border-gray-400 focus:border-black border-dotted bg-gray-200"
                        }
                      />
                      <Typography className="text-gray-600">Ar</Typography>
                    </div>
                    <div className="flex gap-1">
                      <Typography className="invisible">(F)</Typography>
                      <input
                        {...register("prixPrivation")}
                        type="number"
                        className={
                          errors.prixPrivation
                            ? "border-0 outline-none border-b-2 border-red-800 focus:border-red-700 border-dotted bg-red-200"
                            : "border-0 outline-none border-b-2 border-gray-400 focus:border-black border-dotted bg-gray-200"
                        }
                      />
                      <Typography className="text-gray-600">Ar</Typography>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <div className="flex gap-1">
                        <input
                          {...register("prixBrisGlace")}
                          type="number"
                          className={
                            errors.prixBrisGlace
                              ? "border-0 outline-none border-b-2 border-red-800 focus:border-red-700 border-dotted bg-red-200 w-36"
                              : "border-0 outline-none border-b-2 border-gray-400 focus:border-black border-dotted bg-gray-200 w-36"
                          }
                        />
                        <Typography className="text-gray-600">Ar</Typography>
                      </div>
                      <div className="flex">
                        <select
                          name="phenNat"
                          {...register("phenNat")}
                          className={
                            errors.phenNat &&
                            "ring-red-600 ring-1 focus:ring-red-700"
                          }
                        >
                          <option value="0">0</option>
                          <option value="1">1</option>
                        </select>
                        <Typography
                          className="text-gray-600"
                          variant="paragraph"
                        >
                          Phén. Nat
                        </Typography>
                      </div>
                      <div className="flex">
                        <select
                          name="accesHS"
                          {...register("accesHS")}
                          className={
                            errors.accesHS &&
                            "ring-red-600 ring-1 focus:ring-red-700"
                          }
                        >
                          <option value="0">0</option>
                          <option value="1">1</option>
                        </select>
                        <Typography
                          className="text-gray-600"
                          variant="paragraph"
                        >
                          Accès. Hors série
                        </Typography>
                      </div>
                      <div className="flex">
                        <select
                          {...register("passClandest")}
                          className={
                            errors.passClandest &&
                            "ring-red-600 ring-1 focus:ring-red-700"
                          }
                        >
                          <option value="0">0</option>
                          <option value="1">1</option>
                        </select>
                        <Typography
                          className="text-gray-600"
                          variant="paragraph"
                        >
                          Pass.clandest
                        </Typography>
                      </div>
                      <div className="flex">
                        <select
                          {...register("dommagesPneu")}
                          className={
                            errors.dommagesPneu &&
                            "ring-red-600 ring-1 focus:ring-red-700"
                          }
                        >
                          <option value="0">0</option>
                          <option value="1">1</option>
                        </select>
                        <Typography
                          className="text-gray-600"
                          variant="paragraph"
                        >
                          Dommages pneu
                        </Typography>
                      </div>
                      <div className="flex">
                        <select
                          {...register("remorque")}
                          className={
                            errors.remorque &&
                            "ring-red-600 ring-1 focus:ring-red-700"
                          }
                        >
                          <option value="0">0</option>
                          <option value="1">1</option>
                        </select>
                        <Typography
                          className="text-gray-600"
                          variant="paragraph"
                        >
                          Remorque
                        </Typography>
                      </div>
                    </div>
                    <div className="flex">
                      <Typography className="mr-2 text-gray-600">
                        Autres garanties:
                      </Typography>
                      <input
                        {...register("autre1")}
                        type="number"
                        className={
                          errors.autre1
                            ? "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-red-700 focus:border-red-800 w-9 h-5 bg-red-200"
                            : "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-gray-400 focus:border-black w-9 h-5 bg-gray-200"
                        }
                      />
                      <input
                        {...register("autre2")}
                        type="number"
                        className={
                          errors.autre2
                            ? "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-red-700 focus:border-red-800 w-9 h-5 bg-red-200"
                            : "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-gray-400 focus:border-black w-9 h-5 bg-gray-200"
                        }
                      />
                      <input
                        {...register("autre3")}
                        type="number"
                        className={
                          errors.autre3
                            ? "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-red-700 focus:border-red-800 w-9 h-5 bg-red-200"
                            : "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-gray-400 focus:border-black w-9 h-5 bg-gray-200"
                        }
                      />
                      <input
                        {...register("autre4")}
                        type="number"
                        className={
                          errors.autre4
                            ? "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-red-700 focus:border-red-800 w-9 h-5 bg-red-200"
                            : "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-gray-400 focus:border-black w-9 h-5 bg-gray-200"
                        }
                      />
                      <input
                        {...register("autre5")}
                        type="number"
                        className={
                          errors.autre5
                            ? "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-red-700 focus:border-red-800 w-9 h-5 bg-red-200"
                            : "pl-2 outline-none border-dotted border-l-2 border-r-2 border-b-2 border-gray-400 focus:border-black w-9 h-5 bg-gray-200"
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <Textarea
                    {...register("accessoiresHS")}
                    label="Accessoires hors série"
                    className="w-full"
                    error={errors.accessoiresHS ? true : false}
                  />
                  <div className="flex gap-5">
                    <select
                      name="AFP"
                      {...register("AFP")}
                      className={
                        errors.AFP && "ring-red-600 ring-1 focus:ring-red-700"
                      }
                    >
                      <option value="1">1</option>
                      <option value="3">3</option>
                    </select>
                    <Typography className="text-gray-600" variant="paragraph">
                      Assurances Famille Passager (AFP)
                    </Typography>
                  </div>
                  <div className="flex gap-3">
                    <Input
                      error={errors.deces ? true : false}
                      {...register("deces")}
                      type="number"
                      label="Décès"
                    />
                    <Input
                      error={errors.infirmPerm ? true : false}
                      {...register("infirmPerm")}
                      type="number"
                      label="Infirm. perm"
                    />
                  </div>
                  <Input
                    error={errors.fraisTraitement ? true : false}
                    {...register("fraisTraitement")}
                    variant="standard"
                    className="border-dotted"
                    label="Frais de traitement"
                    type="number"
                  />
                </div>
              </div>
              <div className="flex gap-96">
                <Button onClick={handlePrev} disabled={isFirstStep}>
                  Retour
                </Button>
                <Button onClick={handleNext} disabled={isLastStep}>
                  Suivant
                </Button>
              </div>
            </div>

            <div
              className={
                activeStep === 3 ? "showVisibleForm" : "showHiddenForm"
              }
            >
              <h1 className="titleForm px-12">
                RENSEIGNEMENTS CONCERNANT CERTAINES DISPOSITIONS DE LA
                LEGISATION EN VIGEUR
              </h1>
              <div className="flex flex-col gap-5 mx-3 py-3">
                <div className="flex gap-16">
                  <Input
                    error={errors.dateVistiteTech ? true : false}
                    {...register("dateVistiteTech")}
                    type="date"
                    variant="standard"
                    className="border-dotted"
                    label="Période de validité de la visite technique"
                  />
                  <Input
                    error={errors.dateFinVistiteTech ? true : false}
                    {...register("dateFinVistiteTech")}
                    type="date"
                    variant="standard"
                    className="border-dotted"
                    label="Expiration de la visite technique"
                  />
                </div>
                <Input
                  error={errors.numVignette ? true : false}
                  {...register("numVignette")}
                  variant="standard"
                  className="border-dotted"
                  label="N° Vignette"
                />
                <Input
                  error={errors.numAttestation ? true : false}
                  {...register("numAttestation")}
                  variant="standard"
                  className="border-dotted"
                  label="N° attestation d'assurance"
                />
                <Input
                  error={errors.numVignettePatente ? true : false}
                  {...register("numVignettePatente")}
                  variant="standard"
                  className="border-dotted"
                  label="N° Vignette patente"
                />
              </div>
              <div className="flex gap-96">
                <Button onClick={handlePrev} disabled={isFirstStep}>
                  Retour
                </Button>
                <Button color="green" type="submit" className="animate-bounce">
                  Enregistrer
                </Button>
              </div>
            </div>
          </div>
        </fieldset>
      </form>
    );
  }
}
