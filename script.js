const baseURL = "https://latest.currency-api.pages.dev/v1/currencies/";

const dropdowns = document.querySelectorAll(".dropdown select");
const btns = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg")


for (let select of dropdowns){
    for(currCode in countryList ){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "From" && currCode ==="USD"){
            newOption.selected="selected";
        }
        else if(select.name === "To" && currCode ==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption );
    }
    select.addEventListener("change",(ele) =>{
         updateFlag(ele.target);
    })
}
const updateFlag =(element) =>{
    let currCode = element.value; //gives curreency code value.
    let countrycode =countryList[currCode];
    let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
    
};


//from button.
btns.addEventListener("click" , async (ele)=>{
    ele.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value ="1";
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();
    
    
    console.log(fromCurr.value,toCurr.value);
    const URL = `${baseURL}${from}.json`;

    let response = await fetch(URL);
    let data = await response.json();

    let rate = data[from][to];
    console.log(rate);
    let finalAmount = amtVal*rate;
    msg.innerText = `${amtVal}${fromCurr.value} = ${finalAmount}${toCurr.value}`;

 })
