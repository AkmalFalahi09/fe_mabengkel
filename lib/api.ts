import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    }
});



axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // atau cookie/session
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
    (response) => response, 
    (error) => {
      if (error.response?.status === 403) {
       
        if (typeof window !== 'undefined') {
          window.location.href = '/' 
        }
      }
      return Promise.reject(error)
    }
  )

// 🔑 AUTH HELPERS
export const verifyAdmin = async (token: string): Promise<boolean> => {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/me`;
    const result = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "app-key": `${process.env.NEXT_PUBLIC_APP_KEY}`,
      },
    });

    const data = await result.json();
    return data.success;
  } catch (error) {
    console.error("verify Admin error:", error);
    return false;
  }
};

export const verifyUser = async (token: string): Promise<boolean> => {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/user/me`;
    const result = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "app-key": `${process.env.NEXT_PUBLIC_APP_KEY}`,
      },
    });

    const data = await result.json();
    return data.success;
  } catch (error) {
    console.error("verify User error:", error);
    return false;
  }

 
};
