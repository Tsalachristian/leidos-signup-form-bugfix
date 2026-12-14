import { Typography, makeStyles, Button } from "@material-ui/core";
import { Link } from "react-router-dom";

const useStyles = makeStyles(() => ({
  root: {
    display: "grid",
    justifyContent: "center",
    justifyItems: "center",
  },
  link: {
    textDecoration: "none",
  },
}));

/**
 * Renders a landing page for the user to access, providing context and direction within the application.
 */
export const Landing = () => {
  const classes = useStyles();
  return (
    <div className={classes.root}>
      <div>
        <Typography variant="h2">Welcome!</Typography>
      </div>
      <div>
        <Typography component="p">
          Here to try out the new Bureau of Meteorology website?
        </Typography>
      </div>
      <div>
        <p>
          <Link to="/signup" className={classes.link}>
            <Button color="primary" variant="contained">
              Sign up!
            </Button>
          </Link>
        </p>
      </div>
    </div>
  );
};
