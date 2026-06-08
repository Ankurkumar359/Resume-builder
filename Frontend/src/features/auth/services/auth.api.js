import axios from "axios";

const BASE_URL = "http://localhost:3000/api/auth";

export async function register(username, email, password) {
  try {
    console.log("Register request started...");

    const response = await axios.post(
      `${BASE_URL}/register`,
      {
        username,
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );

    console.log("Register success:", response.data);
    return response.data;
  } catch (err) {
    console.error("REGISTER ERROR:", err.response?.data || err.message);

    throw new Error(
      err.response?.data?.message || "Registration failed",
      { cause: err }
    );
  } finally {
    console.log("Register request completed.");
  }
}

export async function login(email, password) {
  try {
    console.log("Login request started...");

    const response = await axios.post(
      `${BASE_URL}/login`,
      {
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );

    console.log("Login success:", response.data);
    return response.data;
  } catch (err) {
    console.error("LOGIN ERROR:", err.response?.data || err.message);

    throw new Error(
      err.response?.data?.message || "Login failed",
      { cause: err }
    );
  } finally {
    console.log("Login request completed.");
  }
}

export async function logout() {
  try {
    console.log("Logout request started...");

    const response = await axios.post(
      `${BASE_URL}/logout`,
      {},
      {
        withCredentials: true,
      }
    );

    console.log("Logout success:", response.data);
    return response.data;
  } catch (err) {
    console.error("LOGOUT ERROR:", err.response?.data || err.message);

    throw new Error(
      err.response?.data?.message || "Logout failed",
      { cause: err }
    );
  } finally {
    console.log("Logout request completed.");
  }
}

export async function getMe() {
  try {
    console.log("GetMe request started...");

    const response = await axios.get(
      `${BASE_URL}/get-me`,
      {
        withCredentials: true,
      }
    );

    console.log("User data:", response.data);
    return response.data;
  } catch (err) {
    console.error("GETME ERROR:", err.response?.data || err.message);

    throw new Error(
      err.response?.data?.message || "Failed to fetch user",
      { cause: err }
    );
  } finally {
    console.log("GetMe request completed.");
  }
}
