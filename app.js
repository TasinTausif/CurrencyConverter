const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurrency = document.querySelector('.from-currency select');
const toCurrency = document.querySelector('.to-currency select');


const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode.toUpperCase()}/flat/64.png`;
    let imgElement = element.parentElement.querySelector("img");//getting the selected item from select and here, going to it's parent element and then getting the img tag
    imgElement.src = newSrc;
}

const updateExchangeRate = async () => {
    let amount = document.querySelector("#amount");
    let amountVal = amount.value;
    if(amountVal === "" || amountVal < 1){
        amount.value = 1;
        amountVal = 1;
    }

    const URL = `${BASE_URL}/${fromCurrency.value}.json`;
    
    try{
        let response = await fetch(URL);
        let data = await response.json();

        let exchangeRate = data[fromCurrency.value][toCurrency.value];
        let totalAmount = (amountVal * exchangeRate).toFixed(2);

        let msg = document.querySelector(".msg");
        msg.innerText = `${amountVal} ${fromCurrency.value.toUpperCase()} = ${totalAmount} ${toCurrency.value.toUpperCase()}`;
    }catch(err){
        console.log("Error: ", err);
    }
}

for(let selectTag of dropdowns){
    for(let currenCode in countryList){
        let newOption = document.createElement('option');
        newOption.value = currenCode;
        newOption.innerText = currenCode.toUpperCase();
        if(selectTag.name === "from-currency" && currenCode === "usd"){
            newOption.selected = "selected";
        }else if(selectTag.name === "to-currency" && currenCode === "bdt"){
            newOption.selected = "selected";
        }
        selectTag.append(newOption);
    }

    selectTag.addEventListener("change", evnt => {
        updateFlag(evnt.target);//target tells which option is clicked from select tag
    });
}

btn.addEventListener("click", (evnt) => {
    evnt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
    updateFlag(fromCurrency);
    updateFlag(toCurrency);
})

    