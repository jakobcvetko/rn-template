import { useNavigation } from "@react-navigation/native";
import nock from "nock";

import { FlowersListScreen } from "./FlowersList.screen";
import { flowrspotApiUrl } from "../../../constants/flowrspot";
import { testFlowerDto1, testFlowerDto2, testFlowerApiResponse } from "../../../testing/fixtures";
import { fireEvent, render, screen, testQueryClient } from "../../../testing/utils";

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useNavigation: jest.fn().mockReturnValue({}),
}));

describe("<FlowersListScreen />", () => {
  const mockNavigation = { navigate: jest.fn() } as const;

  const scope = nock(flowrspotApiUrl).get("/v1/flowers");

  beforeEach(() => {
    (useNavigation as jest.Mock).mockReturnValue(mockNavigation);
  });

  afterEach(() => {
    jest.clearAllMocks();
    testQueryClient.clear();
  });

  it("should render loading indicator if the API is currently being fetched", () => {
    scope.reply(200, testFlowerApiResponse);
    render(<FlowersListScreen />);

    expect(screen.queryByText("Loading...")).toBeOnTheScreen();
  });

  it("should render error message if API call has failed", async () => {
    scope.reply(400, new Error("Something went wrong"));

    render(<FlowersListScreen />);

    expect(await screen.findByText("An error has occurred:", { exact: false })).toBeOnTheScreen();
  });

  it("should render list of flowers once the data is available", async () => {
    scope.reply(200, testFlowerApiResponse);
    render(<FlowersListScreen />);

    expect(await screen.findByText(testFlowerDto1.name)).toBeOnTheScreen();
    expect(await screen.findByText(testFlowerDto2.name)).toBeOnTheScreen();
  });

  it("should render Add new flower button and trigger navigation event on button press", async () => {
    scope.reply(200, testFlowerApiResponse);
    render(<FlowersListScreen />);

    fireEvent.press(await screen.findByRole("button", { name: "Add new Flower" }));

    expect(mockNavigation.navigate).toHaveBeenCalledWith("CreateFlower");
  });
});
