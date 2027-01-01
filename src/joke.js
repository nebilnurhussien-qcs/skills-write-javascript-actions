const url = "https://icanhazdadjoke.com/";

const options = {
  headers: {
    Accept: "application/json",
    "User-Agent": "Writing JavaScript action GitHub Skills exercise.",
  },
};

async function getJoke() {
  const res = await fetch(url, options);

  if (!res.ok) {
    throw new Error(`Joke API returned ${res.status}`);
  }

  const data = await res.json();
  return data.joke;
}

export default getJoke;
