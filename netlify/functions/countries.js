exports.handler = async function (event) {
  const apiKey = process.env.API_KEY;
  const query = event.queryStringParameters?.q || "";

  const base = "https://api.restcountries.com/countries/v5";
const url = query
  ? `${base}?q=${encodeURIComponent(query)}`
  : base;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    const data = await response.json();

    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch country data" }),
    };
  }
};
