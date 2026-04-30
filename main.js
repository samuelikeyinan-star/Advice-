let advice = document.querySelector("#advice");
let text = document.querySelector("#text");
let click = document.querySelector("#click");

let getApi = async () => {
  let fetchApi = await fetch("https://api.adviceslip.com/advice");
  let connect = await fetchApi.json();

  text.textContent = `${connect.slip.advice}`;
  advice.textContent = `ADVICE #${connect.slip.id}`;
};
getApi();

click.addEventListener("click", getApi);
