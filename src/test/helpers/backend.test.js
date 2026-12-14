import { sendToBackend } from "../../main/helpers/backend";

it("returns success on present parameters", async () => {
  const successCode = 201;
  expect(
    await getApiResponseCode(
      "username",
      "password",
      "something",
      "else",
      "email"
    )
  ).toEqual(successCode);
});

it("returns failure on missing parameters, whether empty or non-existent", async () => {
  const failureCode = 400;
  expect(await getApiResponseCode("", "", "", "", "")).toEqual(failureCode);
  expect(await getApiResponseCode("", "s", "s", "s", "s")).toEqual(failureCode);
  expect(await getApiResponseCode("s", "", "s", "s", "s")).toEqual(failureCode);
  expect(await getApiResponseCode("s", "s", "", "s", "s")).toEqual(failureCode);
  expect(await getApiResponseCode("s", "s", "s", "", "s")).toEqual(failureCode);
  expect(await getApiResponseCode("s", "s", "s", "s", "")).toEqual(failureCode);
  expect(await getApiResponseCode(undefined, "s", "s", "s", "s")).toEqual(
    failureCode
  );
  expect(await getApiResponseCode("s", undefined, "s", "s", "s")).toEqual(
    failureCode
  );
  expect(await getApiResponseCode("s", "s", undefined, "s", "s")).toEqual(
    failureCode
  );
  expect(await getApiResponseCode("s", "s", "s", undefined, "s")).toEqual(
    failureCode
  );
  expect(await getApiResponseCode("s", "s", "s", "s", undefined)).toEqual(
    failureCode
  );
});

/**
 * Handles the status code retrieval of the api request. In a real application, the method would be making requests to a real backend, which would require the response from the backend to be mocked (faked).
 * For more information on mocking (which is common across testing frameworks due to the flexibility it gives when isolation testing), see https://en.wikipedia.org/wiki/Mock_object.
 */
const getApiResponseCode = async (
  username,
  password,
  firstName,
  lastName,
  email
) =>
  JSON.parse(
    await sendToBackend(username, password, firstName, lastName, email, true)
  ).statusCode;
