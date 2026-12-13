const FAKE_TOKEN = "news-explorer-fake-token";

export const register = (name, email, password) => {
  const user = {
    name,
    email,
    _id: "fake-user-id",
  };

  localStorage.setItem("registeredUser", JSON.stringify(user));

  return Promise.resolve({ data: user });
};

export const authorize = (email, password) => {
  const registeredUser = JSON.parse(
    localStorage.getItem("registeredUser") || "null",
  );

  const user =
    registeredUser?.email === email
      ? registeredUser
      : {
          name: "Elise",
          email,
          _id: "fake-user-id",
        };

  localStorage.setItem("currentUser", JSON.stringify(user));

  return Promise.resolve({
    token: FAKE_TOKEN,
  });
};

export const checkToken = (token) => {
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");

  if (token !== FAKE_TOKEN || !user) {
    return Promise.reject(new Error("Invalid token"));
  }

  return Promise.resolve({
    data: user,
  });
};
