import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SnackbarProvider } from "notistack";
import { SignupForm } from "../../main/components/SignupForm";

// This mock is needed so that we can check whether the snackbars are created correctly,
// since we have no reference outside of this.
const mockSnackbar = jest.fn();
jest.mock("notistack", () => ({
  ...jest.requireActual("notistack"),
  useSnackbar: () => {
    return {
      enqueueSnackbar: mockSnackbar,
    };
  },
}));

/**
 * Wrapper rendering component so that we always have a snackbar present for our output.
 */
const renderComponent = () =>
  render(
    <SnackbarProvider>
      <SignupForm />
    </SnackbarProvider>
  );

// We need to reset the mock to its initial state each test, so that it doesn't false positive.
afterEach(() => {
  mockSnackbar.mockReset();
});

it("renders the username text box", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByRole("textbox", { name: "Username" });

  expect(element).toBeInTheDocument();
});

it("renders the password text box", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByPlaceholderText("Password");

  expect(element).toBeInTheDocument();
});

it("renders the password confirm text box", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByPlaceholderText("Password (Confirm)");

  expect(element).toBeInTheDocument();
});

it("renders the name text box", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByRole("textbox", { name: "Name" });

  expect(element).toBeInTheDocument();
});

it("renders the email text box", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByRole("textbox", { name: "Email" });

  expect(element).toBeInTheDocument();
});

it("renders the mailing list checkbox", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByLabelText("mailing-list-checkbox");

  expect(element).toBeInTheDocument();
});

it("renders the submit button", () => {
  renderComponent(<SignupForm />);

  const element = screen.getByRole("button", { name: "Submit" });

  expect(element).toBeInTheDocument();
});

it("renders a message on success for the user.", async () => {
  renderComponent(<SignupForm />);

  // Store a reference to the expected results.
  const username = "username";
  const password = "password";
  const name = "Sample name";
  const email = "email@place.com";

  // Simulate typing the details in, then clicking submit.
  const usernameInput = screen.getByRole("textbox", { name: "Username" });
  userEvent.type(usernameInput, username);
  expect(usernameInput.value).toBe(username);

  const passwordInput = screen.getByPlaceholderText("Password");
  userEvent.type(passwordInput, password);
  expect(passwordInput.value).toBe(password);

  const passwordConfirmInput = screen.getByPlaceholderText(
    "Password (Confirm)"
  );
  userEvent.type(passwordConfirmInput, password);
  expect(passwordConfirmInput.value).toBe(password);

  const nameInput = screen.getByRole("textbox", { name: "Name" });
  userEvent.type(nameInput, name);
  expect(nameInput.value).toBe(name);

  const emailInput = screen.getByRole("textbox", { name: "Email" });
  userEvent.type(emailInput, email);
  expect(emailInput.value).toBe(email);

  userEvent.click(screen.getByRole("button", { name: "Submit" }));

  // We need to check what snackbar was created since that's our output.
  await waitFor(() =>
    expect(mockSnackbar).toHaveBeenCalledWith(
      // The user's first and last names should be in the success message.
      // Expected first and last name written explicitly (not recomputed with split)
      "Thanks for signing up, Sample name!",
      { variant: "success" }
    )
  );
});

it("doesn't remove field contents on submission.", async () => {
  renderComponent(<SignupForm />);

  // Store a reference to the expected results.
  const username = "username";
  const password = "password";
  const name = "Sample name";
  const email = "email@place.com";

  // Simulate typing the details in, then clicking submit.
  const usernameInput = screen.getByRole("textbox", { name: "Username" });
  userEvent.type(usernameInput, username);
  expect(usernameInput.value).toBe(username);

  const passwordInput = screen.getByPlaceholderText("Password");
  userEvent.type(passwordInput, password);
  expect(passwordInput.value).toBe(password);

  const passwordConfirmInput = screen.getByPlaceholderText(
    "Password (Confirm)"
  );
  userEvent.type(passwordConfirmInput, password);
  expect(passwordConfirmInput.value).toBe(password);

  const nameInput = screen.getByRole("textbox", { name: "Name" });
  userEvent.type(nameInput, name);
  expect(nameInput.value).toBe(name);

  const emailInput = screen.getByRole("textbox", { name: "Email" });
  userEvent.type(emailInput, email);
  expect(emailInput.value).toBe(email);

  userEvent.click(screen.getByRole("button", { name: "Submit" }));

  // We need to check what snackbar was created since that's our output and indication of success.
  await waitFor(() =>
    expect(mockSnackbar).toHaveBeenCalledWith(
      expect.stringContaining("Thanks"),
      { variant: "success" }
    )
  );

  // Validate that the fields are the same as they were before the form was fully submitted.
  expect(usernameInput.value).toBe(username);
  expect(passwordInput.value).toBe(password);
  expect(passwordConfirmInput.value).toBe(password);
  expect(nameInput.value).toBe(name);
  expect(emailInput.value).toBe(email);
});

// Regression test for the bug: with a middle name, the last name must be the LAST word
it("uses the last word as the last name when a middle name is entered", async () => {
  renderComponent(<SignupForm />);

  // A full name that includes a middle name ("Paul")
  const name = "John Paul Smith";

  // Fill in every required field of the form
  userEvent.type(screen.getByRole("textbox", { name: "Username" }), "username");
  userEvent.type(screen.getByPlaceholderText("Password"), "password");
  userEvent.type(screen.getByPlaceholderText("Password (Confirm)"), "password");
  userEvent.type(screen.getByRole("textbox", { name: "Name" }), name);
  userEvent.type(
    screen.getByRole("textbox", { name: "Email" }),
    "email@place.com"
  );

  // Click the Submit button
  userEvent.click(screen.getByRole("button", { name: "Submit" }));

  // The success message must show "John Smith" (not "John Paul")
  await waitFor(() =>
    expect(mockSnackbar).toHaveBeenCalledWith(
      "Thanks for signing up, John Smith!",
      {
        variant: "success",
      }
    )
  );
});
