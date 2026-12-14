import { AppBar, Container, Toolbar, Typography } from "@material-ui/core";
import Link from "@material-ui/core/Link";
import { makeStyles } from "@material-ui/core/styles";
import { Link as RouterLink, Route, Switch } from "react-router-dom";
import { Landing } from "./Landing";
import { SignupForm } from "./SignupForm";

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    paddingTop: theme.spacing(3),
  },
  title: {
    flexGrow: 1,
  },
  link: {
    textDecoration: "none",
  },
}));

export const App = () => {
  const classes = useStyles();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Link underline="none" component={RouterLink} to="/" color="inherit">
            <Typography variant="h6" className={classes.title}>
              Bureau of Meteorology
            </Typography>
          </Link>
        </Toolbar>
      </AppBar>
      <Container className={classes.root}>
        <Switch>
          <Route path="/signup">
            <SignupForm />
          </Route>
          <Route path="/">
            <Landing />
          </Route>
        </Switch>
      </Container>
    </>
  );
};
