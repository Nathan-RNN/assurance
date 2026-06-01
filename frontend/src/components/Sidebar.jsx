import React from "react";
import {
  Card,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Typography,
} from "@material-tailwind/react";
import {
  HomeIcon,
  UserPlusIcon,
  ClipboardDocumentListIcon,
  BellIcon,
} from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/téléchargement.png";

export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <Card className="h-screen rounded-none flex flex-col gap-8 bg-teal-900">
      <img
        src={logo}
        className="h-20 object-contain bg-white"
        alt="Logo assurance ARO"
      />

      <List className="mt-28 text-center text-white">
        <ListItem onClick={() => navigate("/accueil")}>
          <ListItemPrefix>
            <HomeIcon className="h-5 w-5" />
          </ListItemPrefix>
          Accueil
        </ListItem>
        <ListItem onClick={() => navigate("/nouveau-contrat")}>
          <ListItemPrefix>
            <UserPlusIcon className="h-5 w-5" />
          </ListItemPrefix>
          Nouveau contrat
        </ListItem>
        <ListItem onClick={() => navigate("/notification")}>
          <ListItemPrefix>
            <BellIcon className="h-5 w-5" />
          </ListItemPrefix>
          Notification
          <ListItemSuffix>
            <Chip
              value="14"
              size="sm"
              variant="ghost"
              color="blue-gray"
              className="rounded-full"
            />
          </ListItemSuffix>
        </ListItem>
        <ListItem onClick={() => navigate("/liste-contrats")}>
          <ListItemPrefix>
            <ClipboardDocumentListIcon className="h-5 w-5" />
          </ListItemPrefix>
          Liste des contrats
          <ListItemSuffix>
            <Chip
              value="14"
              size="sm"
              variant="ghost"
              color="blue-gray"
              className="rounded-full"
            />
          </ListItemSuffix>
        </ListItem>
      </List>
    </Card>
  );
}
