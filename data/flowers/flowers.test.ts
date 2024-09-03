import { renderHook } from "@testing-library/react-hooks";
import { AxiosError } from "axios";
import nock from "nock";

import { flowersListDtoModel } from "./flowers.models";
import { useFlowersList } from "./flowers.queries";
import { flowrspotApiUrl } from "../../constants/flowrspot";
import { testFlowerApiResponse } from "../../testing/fixtures";
import { TestQueryProvider, testQueryClient } from "../../testing/utils";

describe("flowers api", () => {
  afterEach(() => {
    // Clear the client after each test run to have a clean state
    testQueryClient.clear();
  });

  describe("list", () => {
    const scope = nock(flowrspotApiUrl).get("/v1/flowers");

    it("should return the fetched data when API call is successful", async () => {
      scope.reply(200, testFlowerApiResponse);
      const { result, waitFor } = renderHook(() => useFlowersList(), { wrapper: TestQueryProvider });

      expect(result.current.isFetching).toBe(true);

      await waitFor(() => result.current.isSuccess);

      expect(result.current.data).toEqual(flowersListDtoModel.parse(testFlowerApiResponse));
    });

    it("should return error when API call fails", async () => {
      const error = new AxiosError("Request failed with status code 400");
      scope.reply(400, error);
      const { result, waitFor } = renderHook(() => useFlowersList(), { wrapper: TestQueryProvider });

      expect(result.current.isFetching).toBe(true);

      await waitFor(() => result.current.isError);

      expect(result.current.data).not.toBeDefined();
      expect(result.current.error).toEqual(error);
    });
  });
});
