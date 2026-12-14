/**
 * Sends the details provided to the backend, to be added into the database.
 *
 * @param username Unique username.
 * @param password Secure password.
 * @param firstName Users first name.
 * @param lastName Users surname.
 * @param email Users email.
 * @param mailingList Whether the user would like to be added to the mailing list.
 */
export const sendToBackend = (
  username,
  password,
  firstName,
  lastName,
  email,
  mailingList
) => {
  // If details are missing, an error should be provided.
  if (!username || !password || !firstName || !lastName || !email) {
    return new Promise((resolve) =>
      setTimeout(() => resolve(JSON.stringify({ statusCode: 400 })), 200)
    );
  }

  if (!mailingList) {
    console.log("User has opted out of the mailing list");
  }

  // Simulate sending something and getting a response instead of actually doing something, since this method is a
  // stub for the Virtual Experience.
  return new Promise((resolve) =>
    // Fake a success response, with 201 indicating that something was created. 200 represents how long to wait before responding to the calling method.
    setTimeout(() => resolve(JSON.stringify({ statusCode: 201 })), 200)
  );
};
