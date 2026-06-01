import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Spinner, Alert, Button, Typography } from "@material-tailwind/react";
import axios from "axios";
import { BackspaceIcon } from "@heroicons/react/24/solid";
import { PDFViewer } from "@react-pdf/renderer";
import PDF_form from "../components/PDF_form";
import { PDFDownloadLink } from "@react-pdf/renderer";

export default function Contrat() {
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

  if (isLoading) {
    return <Spinner className="h-12 w-12" />;
  } else if (isError) {
    return <Alert color="red">{error.message}</Alert>;
  } else {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex h-20 bg-white items-center">
          <BackspaceIcon
            className="h-6 w-6 text-gray-500 basis-1/3 cursor-pointer"
            onClick={() => navigate("/liste-contrats")}
          />
          <Typography variant="h5" className="basis-2/3">
            Contrat de l'assuré n°
            <span className="text-teal-800">{contrat.numAssure}</span>
          </Typography>
        </div>
        <PDFViewer>
          <PDF_form contrat={contrat} />
        </PDFViewer>
        <div>
          <PDFDownloadLink
            document={<PDF_form />}
            fileName={contrat?.numAssure && `Assuré_n°${contrat.numAssure}.pdf`}
          >
            {({ blob, url, loading, error }) =>
              loading ? (
                <Spinner className="h-12 w-12" />
              ) : (
                <Button>Télécharger PDF</Button>
              )
            }
          </PDFDownloadLink>
        </div>
      </div>
    );
  }
}
