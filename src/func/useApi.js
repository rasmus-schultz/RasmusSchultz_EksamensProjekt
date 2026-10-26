export const serverPath = "http://localhost:3042";

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
}

// Get endpoint
export function apiGet(endpoint, setLoading = () => {}) {
  return fetch(`${serverPath}/${endpoint}`, {
    headers: {
      ...getAuthHeaders(),
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Could not fetch. Status: ${res.status}`);
      }
      return res.json();
    })
    .then((json) => {
      if (json.status === "error") {
        throw new Error(json.message);
      }
      return json.data;
    })
    .finally(() => {
      setLoading(false);
    });
}

// POST method
export function apiPost(endpoint, data) {
  const isFormData = data instanceof FormData;

  return fetch(`${serverPath}/${endpoint}`, {
    method: "POST",

    headers: {
      ...getAuthHeaders(),

      ...(isFormData
        ? {}
        : {
            "Content-Type": "application/json",
          }),
    },

    body: isFormData ? data : JSON.stringify(data),
  })
    .then(async (res) => {
      const responseText = await res.text();
      if (!res.ok) {
        throw new Error(
          `Could not post. Status: ${res.status}. ${responseText}`,
        );
      }

      return JSON.parse(responseText);
    })
    .then((json) => {
      if (json.status === "error") {
        throw new Error(json.message);
      }

      return json.data;
    });
}

// PUT method
export function apiEdit(endpoint, data) {
  const isFormData = data instanceof FormData;

  return fetch(`${serverPath}/${endpoint}`, {
    method: "PUT",

    headers: {
      ...getAuthHeaders(),

      ...(isFormData
        ? {}
        : {
            "Content-Type": "application/json",
          }),
    },

    body: isFormData ? data : JSON.stringify(data),
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Could not update. Status: ${res.status}`);
      }

      return res.json();
    })
    .then((json) => {
      if (json.status === "error") {
        throw new Error(json.message);
      }

      return json.data;
    });
}

// DELETE method
export function apiDel(endpoint) {
  return fetch(`${serverPath}/${endpoint}`, {
    method: "DELETE",

    headers: {
      ...getAuthHeaders(),
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Could not delete. Status: ${res.status}`);
      }

      return res.json();
    })
    .then((json) => {
      if (json.status === "error") {
        throw new Error(json.message);
      }

      return json.data;
    });
}

// Check if token is valid and return user data
export function apiTokenCheck(token) {
  return fetch(`${serverPath}/auth/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      token: token,
    }),
  })
    .then(async (res) => {
      const responseText = await res.text();

      if (!res.ok) {
        throw new Error(
          `Could not check token. Status: ${res.status}. ${responseText}`,
        );
      }

      return JSON.parse(responseText);
    })
    .then((json) => {
      if (json.status === "error") {
        throw new Error(json.message);
      }

      return json.data;
    });
}
