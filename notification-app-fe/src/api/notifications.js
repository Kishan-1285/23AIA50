import axios from "axios";

const TOKEN = "YOUR_ACCESS_TOKEN";

const BASE_URL = "http://4.224.186.213/evaluation-service";

export async function fetchNotifications() {
  try {
    const response = await axios.get(`${BASE_URL}/notifications`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch notifications"
    );
  }
}