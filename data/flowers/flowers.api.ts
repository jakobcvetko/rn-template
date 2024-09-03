import { flowersListDtoModel } from "./flowers.models";
import { AppRestClient } from "../../utils/rest";

export namespace FlowersApi {
  export const list = async () => {
    return AppRestClient.get("/v1/flowers", { resSchema: flowersListDtoModel });
  };
}
