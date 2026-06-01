import axios from "axios";

const contractsApi = axios.create({
  baseURL: "http://localhost:4000",
});

export const getContracts = async () => {
  const rep = await contractsApi.get("/contrats/liste-contrats");
  return rep.data;
};

export const createContract = async (contract) => {
  return await contractsApi.post("/contrats/nouveau-contrat", contract);
};

export const updateContract = async (updatedContract) => {
  return await contractsApi.patch(
    `/contrats/modifier/${updatedContract._id}`,
    updatedContract
  );
};

export const deleteContract = async ({ id }) => {
  return await contractsApi.delete(`/contrats/supprimer/${id}`, id);
};

export default contractsApi;
