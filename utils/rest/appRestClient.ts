import { RestClient } from "./restClient";
import { flowrspotApiUrl } from "../../constants/flowrspot";

export const AppRestClient = new RestClient({ config: { baseURL: flowrspotApiUrl } });
