// for (code in countryList) {
//   console.log(code);
// }
let baseUrl =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";
const btn = document.querySelector("#exchange");
let select = document.querySelectorAll(".sele");
const fromCur = document.querySelector(`select[name="from"]`);
const toCur = document.querySelector(`select[name="to"]`);
for (let sel of select) {
  for (curCode in countryList) {
    let newoption = document.createElement("option");
    newoption.innerText = curCode;
    newoption.value = curCode;
    if (sel.name === "from" && curCode === "USD") {
      newoption.selected = "selected";
    } else if (sel.name === "to" && curCode === "INR") {
      newoption.selected = "selected";
    }
    sel.append(newoption);
  }
  sel.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}
updateFlag = (element) => {
  let counCode = countryList[element.value];
  let nsrc = `https://flagsapi.com/${counCode}/shiny/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = nsrc;
};
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  let amount = document.querySelector("#amount");
  if (amount.value == "" || amount.value < 0) {
    amount.value = "1";
  }
  //   console.log(amount.value);
  //   console.log(fromCur.value);
  //   console.log(toCur.value);
  let fromVal = fromCur.value.toLowerCase();
  let toVal = toCur.value.toLowerCase();
  fetch(`${baseUrl}${fromVal}.json`)
    .then((res) => res.json())
    .then((data) => {
      let convertVal = data[fromVal][toVal];
      document.querySelector("#value").innerText = `${amount.value}${
        fromCur.value
      } = ${(amount.value * convertVal).toFixed(2)}${toCur.value}`;
    });
});
