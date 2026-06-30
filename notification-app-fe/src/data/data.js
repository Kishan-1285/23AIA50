import axios from "axios";

const TOKEN =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJraXNoYW5yYWd1bmF0aGFuMjZAZ21haWwuY29tIiwiZXhwIjoxNzgyODAzNzk0LCJpYXQiOjE3ODI4MDI4OTQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmMzg5ZGQ3MS0xOGMxLTQ1MDktYjRkZi1lZDAzMmI2Y2JjOTkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJraXNoYW4iLCJzdWIiOiJiZDJjMTVjZC1kYzUwLTRiOTUtYjU3My1jOGI1Y2QxMjQ5NjcifSwiZW1haWwiOiJraXNoYW5yYWd1bmF0aGFuMjZAZ21haWwuY29tIiwibmFtZSI6Imtpc2hhbiIsInJvbGxObyI6IjIzYWlhNTAiLCJhY2Nlc3NDb2RlIjoiV2pOeUNUIiwiY2xpZW50SUQiOiJiZDJjMTVjZC1kYzUwLTRiOTUtYjU3My1jOGI1Y2QxMjQ5NjciLCJjbGllbnRTZWNyZXQiOiJQQVBxVWJueWZoY0Fta25zIn0.Rmeoe_4XQc7uHbPfXsj1uTDxSDcGdaxX_ACtTH2NRag";

export async function data(stack, level, packageName, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    return null;
  }
}