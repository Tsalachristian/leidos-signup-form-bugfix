import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  TextField,
  Typography,
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import { sendToBackend } from "../helpers/backend";
import { parseFullName } from "../helpers/name";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "grid",
    justifyContent: "center",
    justifyItems: "center",
  },
  submit: {
    marginTop: theme.spacing(2),
  },
}));

/**
 * Renders a signup form that can be submitted in order to register a user on the backend.
 */
export const SignupForm = () => {
  const classes = useStyles();
  const { enqueueSnackbar } = useSnackbar();

  // Getter and setter for state pertaining to the name that a user has entered.
  // See https://reactjs.org/docs/hooks-state.html for information on how this works.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [secondPass, setSecondPass] = useState("");
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mailingList, setMailingList] = useState(true);

  /**
   * Handles submission of the form, providing a useful text output to the user so that they know the signup was successful.
   *
   * @param event React event containing the click that triggered this method.
   */
  const handleSubmit = async (event) => {
    // Stop the click from triggering a proper form submission, since we're handling it through React instead of using HTML.
    event.preventDefault();

    // Don't submit if the passwords don't match since it's a validation error.
    if (!passwordsMatch) {
      return;
    }
    // Split the full name: first word = first name, last word = surname.
    // Any words in between are middle names and are not sent to the backend.
    const { firstName, lastName } = parseFullName(name);

    // Make a submission to the API.
    sendToBackend(username, password, firstName, lastName, email, mailingList)
      // Do something once the request comes back from the backend.
      .then((response) => JSON.parse(response))

      // Do something with the json response.
      .then((data) => {
        // 200 and 201 status codes mean that nothing odd happened.
        if (data.statusCode === 200 || data.statusCode === 201) {
          // Show the user that their signup was successful.
          enqueueSnackbar(`Thanks for signing up, ${firstName} ${lastName}!`, {
            variant: "success",
          });
        } else {
          // In any other case, something went wrong so we should let them know.
          enqueueSnackbar(
            "Something went wrong when submitting your details, please ensure that you've entered into each text box.",
            { variant: "error" }
          );
          console.error(data.statusCode);
        }
      })

      // Handle anything that might throw exceptions.
      .catch((reason) => {
        enqueueSnackbar(
          "Failed to create your user, please ensure that your email is valid.",
          { variant: "error" }
        );

        // Do something with the response code so that we can debug it from the frontend.
        // The backend should have proper logs, some services attach a unique error id so that they can be correlated.
        console.error(reason);
      });
  };

  // Hooks into any changes to password or secondPass in order to update our form validation.
  useEffect(() => {
    setPasswordsMatch(password === secondPass);
  }, [password, secondPass]);

  return (
    <>
      <Grid className={classes.root}>
        <Typography variant="h3" component={"div"}>
          Sign up today!
        </Typography>
        <FormControl
          component="form"
          onSubmit={handleSubmit}
          margin="normal"
          className={classes.formControl}
        >
          <TextField
            id="username-input"
            label="Username"
            placeholder="Username"
            required
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Grid container>
            <Grid container item xs={6}>
              <TextField
                placeholder="Password"
                id="password-input"
                label="Password"
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Grid>
            <Grid container item xs={6} style={{ justifyContent: "flex-end" }}>
              <TextField
                aria-label="testing"
                id="password-confirm-input"
                label="Password (Confirm)"
                placeholder="Password (Confirm)"
                required
                type="password"
                error={!passwordsMatch}
                value={secondPass}
                helperText={!passwordsMatch ? "Passwords don't match" : ""}
                onChange={(e) => setSecondPass(e.target.value)}
              />
            </Grid>
          </Grid>
          <TextField
            id="name-input"
            label="Name"
            placeholder="Name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            id="email-input"
            label="Email"
            placeholder="Email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <FormControlLabel
            label="Do you wish to receive occasional email updates?"
            aria-label="mailing-list-checkbox"
            control={
              <Checkbox
                checked={mailingList}
                onChange={(e) => setMailingList(e.target.checked)}
                name="mailing-list"
              />
            }
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            className={classes.submit}
          >
            Submit
          </Button>
        </FormControl>
      </Grid>
    </>
  );
};
