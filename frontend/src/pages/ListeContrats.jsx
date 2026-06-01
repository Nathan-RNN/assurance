import {
  MagnifyingGlassIcon,
  ChevronUpDownIcon,
} from "@heroicons/react/24/outline";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/solid";
import {
  Card,
  CardHeader,
  Input,
  Typography,
  Button,
  CardBody,
  CardFooter,
  Tabs,
  TabsHeader,
  Tab,
  IconButton,
  Tooltip,
  Spinner,
  Alert,
} from "@material-tailwind/react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getContracts } from "./../api/contractsApi";

const TABS = [
  {
    label: "N° Assuré",
    value: "numAssure",
  },
  {
    label: "Nom complet",
    value: "nomComplet",
  },
  {
    label: "N° Police AUTO",
    value: "numPoliceAUTO",
  },
];

const TABLE_HEAD = [
  "Nom complet",
  "N°assuré",
  "N° Police auto",
  "Date d'effet",
  "Date d'expiration",
  "Modifier/Supprimer",
];

export default function ListeContrats() {
  const { isLoading, isError, error, data } = useQuery(
    ["contracts"],
    getContracts
  );

  const [filterText, setfilterText] = useState("numAssure");
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  if (isLoading) {
    return <Spinner className="h-12 w-12" />;
  } else if (isError) {
    return <Alert color="red">{error.message}</Alert>;
  } else {
    return (
      <Card className="w-full rounded-none">
        <CardHeader floated={false} shadow={false} className="rounded-none">
          <div className="flex flex-col items-center">
            <Typography
              className="text-center underline decoration-double mb-2 bg-gray-300"
              variant="h5"
            >
              LA LISTE DES CONTRATS:
            </Typography>
            <div className="flex flex-col items-center justify-between gap-2 md:flex-row">
              <Tabs value="numAssure" className="w-full md:w-max">
                <TabsHeader className="whitespace-nowrap rounded-none">
                  {TABS.map(({ label, value }) => (
                    <label key={value} htmlFor={value}>
                      <Tab
                        key={value}
                        value={value}
                        onClick={() => setfilterText(value)}
                      >
                        &nbsp;&nbsp;{label}&nbsp;&nbsp;
                      </Tab>
                    </label>
                  ))}
                </TabsHeader>
                <Input
                  label="Rechercher"
                  id={filterText}
                  icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </Tabs>
            </div>
          </div>
        </CardHeader>
        <CardBody className="overflow-scroll px-0">
          <table className="mt-4 w-full min-w-max table-auto text-left">
            <thead>
              <tr>
                {TABLE_HEAD.map((head, index) => (
                  <th
                    key={head}
                    className="cursor-pointer border-y border-blue-gray-100 bg-blue-gray-50/50 p-4 transition-colors hover:bg-blue-gray-50"
                  >
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="flex items-center justify-between font-bold leading-none opacity-70"
                    >
                      {head}{" "}
                      {index !== TABLE_HEAD.length - 1 && (
                        <ChevronUpDownIcon
                          strokeWidth={2}
                          className="h-4 w-4"
                        />
                      )}
                    </Typography>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data
                .filter((obj) =>
                  obj[filterText]
                    .toLowerCase()
                    .includes(searchValue.toLowerCase())
                )
                .map(
                  (
                    {
                      _id,
                      nomComplet,
                      numAssure,
                      numPoliceAUTO,
                      dateEffet,
                      dateExpiration,
                    },
                    index
                  ) => {
                    const isLast = index === data.length - 1;
                    const classes = isLast
                      ? "p-4"
                      : "p-4 border-b border-blue-gray-50";

                    return (
                      <tr
                        key={nomComplet}
                        className="hover:bg-blue-gray-50 cursor-pointer"
                      >
                        <td
                          className={classes}
                          onClick={() => navigate(`/contrat/${_id}`)}
                        >
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {nomComplet}
                          </Typography>
                        </td>
                        <td
                          className={classes}
                          onClick={() => navigate(`/contrat/${_id}`)}
                        >
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {numAssure}
                          </Typography>
                        </td>
                        <td
                          className={classes}
                          onClick={() => navigate(`/contrat/${_id}`)}
                        >
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {numPoliceAUTO}
                          </Typography>
                        </td>
                        <td
                          className={classes}
                          onClick={() => navigate(`/contrat/${_id}`)}
                        >
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {format(new Date(dateEffet), "yyyy/dd/MM")}
                          </Typography>
                        </td>
                        <td
                          className={classes}
                          onClick={() => navigate(`/contrat/${_id}`)}
                        >
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {format(new Date(dateExpiration), "yyyy/dd/MM")}
                          </Typography>
                        </td>

                        <td className={classes}>
                          <div className="flex gap-2">
                            <Tooltip content="Modifier le contrat">
                              <IconButton
                                variant="text"
                                onClick={() => navigate(`/modifier/${_id}`)}
                              >
                                <PencilIcon className="h-4 w-4 text-green-700" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip content="Supprimer le contrat">
                              <IconButton
                                variant="text"
                                onClick={() => navigate(`/supprimer/${_id}`)}
                              >
                                <TrashIcon className="h-4 w-4 text-red-700" />
                              </IconButton>
                            </Tooltip>
                          </div>
                        </td>
                      </tr>
                    );
                  }
                )}
            </tbody>
          </table>
        </CardBody>
        <CardFooter className="flex items-center justify-between border-t border-blue-gray-50 p-4">
          <Typography variant="small" color="blue-gray" className="font-normal">
            Page 1 of 10
          </Typography>
          <div className="flex gap-2">
            <Button variant="outlined" size="sm">
              retour
            </Button>
            <Button variant="outlined" size="sm">
              Suivant
            </Button>
          </div>
        </CardFooter>
      </Card>
    );
  }
}
