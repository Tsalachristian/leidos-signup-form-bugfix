import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { Landing } from "../../main/components/Landing";

const newContents = "sample contents";
const renderComponent = () =>
  render(
    <BrowserRouter>
      <Switch>
        <Route path="/signup">
          <div>{newContents}</div>
        </Route>
        <Route path="/">
          <Landing />
        </Route>
      </Switch>
    </BrowserRouter>
  );

it("should render a button for going to the signup page", () => {
  renderComponent();

  expect(screen.getByRole("button", { name: /Sign up!/i })).toBeInTheDocument();
});

it("should go to the signup page if the sign up button is clicked", () => {
  renderComponent();

  userEvent.click(screen.getByRole("button", { name: /Sign up!/i }));
  expect(screen.getByText(newContents)).toBeInTheDocument();
});
