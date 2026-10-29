// useApi.js

export const serverPath = "http://localhost:3042";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Request handler
async function request(
  endpoint,
  { method = "GET", data, setLoading = () => {}, auth = true } = {},
) {
  try {
    const isFormData =
      typeof FormData !== "undefined" && data instanceof FormData;

    const headers = {
      ...(auth ? getAuthHeaders() : {}),
      ...(data !== undefined && !isFormData
        ? { "Content-Type": "application/json" }
        : {}),
    };

    const options = {
      method,
      headers,
    };

    if (data !== undefined) {
      options.body = isFormData ? data : JSON.stringify(data);
    }

    const res = await fetch(`${serverPath}/${endpoint}`, options);
    const responseText = await res.text();

    let json = null;

    if (responseText) {
      try {
        json = JSON.parse(responseText);
      } catch {
        if (res.ok) {
          throw new Error("Invalid server response.");
        }
      }
    }

    // Handle errors
    if (!res.ok) {
      throw new Error(
        json?.message ||
          responseText ||
          `Request failed. Status: ${res.status}`,
      );
    }
    if (json?.status === "error") {
      throw new Error(json.message || "Something went wrong.");
    }

    return json?.data;
  } finally {
    setLoading(false);
  }
}

// GET method
export function apiGet(endpoint, setLoading = () => {}) {
  return request(endpoint, { setLoading });
}

// POST method
export function apiPost(endpoint, data, setLoading = () => {}) {
  return request(endpoint, {
    method: "POST",
    data,
    setLoading,
  });
}

// PUT method
export function apiPut(endpoint, data, setLoading = () => {}) {
  return request(endpoint, {
    method: "PUT",
    data,
    setLoading,
  });
}

// DELETE method
export function apiDelete(endpoint, setLoading = () => {}) {
  return request(endpoint, {
    method: "DELETE",
    setLoading,
  });
}

// Validate token
export function apiTokenCheck(token, setLoading = () => {}) {
  return request("auth/token", {
    method: "POST",
    data: { token },
    setLoading,
    auth: false,
  });
}
