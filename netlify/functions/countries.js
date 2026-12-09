exports.handler = async function (event) {
  const apiKey = process.env.API_KEY;
  const params = event.queryStringParameters || {};
  const query = params.q || "";
  const code = params.code || "";

  const base = "https://api.restcountries.com/countries/v5";
  let url = base;
  if (code) {
    url = `${base}/codes.alpha_3/${encodeURIComponent(code)}`;
  } else if (query) {
    url = `${base}?q=${encodeURIComponent(query)}`;
  }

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