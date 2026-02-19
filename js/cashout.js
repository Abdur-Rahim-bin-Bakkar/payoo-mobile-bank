let cashoutBtn = getElement('cashout-btn');
cashoutBtn.addEventListener("click",function(e){
    let number = getValueFormInput('cashout-number');
    if(number.length !==11){
        alert('invalid number');
        return;
    }
    let cruntBlance = getValueFormElement('balance');
    let cashoutAmoune = getValueFormInput('cashOut-amount')
    if(Number(cruntBlance) < Number(cashoutAmoune)){
        alert('invalid amount');
        return;
    }
    let pin = getValueFormInput('cashout-pin')
    if(pin === '2026'){
        alert('successfully cash out')
        let newBlance= Number(cruntBlance) - Number(cashoutAmoune);
        setBalance(newBlance)

         let info = `<p class="text-[#080808c8] text-[15px]">Cashout <span class="text-primary font-semibold">${cashoutAmoune}</span> TAKA Success to <span class="text-primary font-semibold"> ${number}</span> </p> `
        let now = new Date();

        let day = now.getDate();
        let month = now.getMonth() + 1;
        let year = now.getFullYear();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let time = `<p class="text-[#080808c8] font-bold text-[15px]">date is: <span class="text-primary font-semibold"> ${day}-${month}-${year}</span> and time is <span class="text-primary font-semibold">${hours}:${minutes}</span></p>`
        historyAdd("Mobile Bank", info, time,newBlance)
    }
    else{
        alert('invalid pin number')
    }
    console.log(typeof number,typeof cruntBlance,typeof cashoutAmoune,typeof pin)
})


// document.getElementById('cashout-btn').addEventListener('click', function (e) {
//     let cruntbalanceElo = document.getElementById('balance');
//     let cruntbalanceValue = cruntbalanceElo.innerText;

//     let cashoutNumberInput = document.getElementById('cashout-number');
//     let cashOutnumberValue = cashoutNumberInput.value;
//     ;
//     if (cashOutnumberValue.length !== 11) {
//         alert('invalid number')
//         return;
//     }



//     let cashoutAmountInput = document.getElementById('cashOut-amount');
//     let cashOutAmountValue = cashoutAmountInput.value;
//     console.groupCollapsed(typeof cruntbalanceValue, typeof cashOutAmountValue)

//     let cashOutPinInput = document.getElementById('cashout-pin');
//     let cashOutPinValue = cashOutPinInput.value;

//     let newBlance = Number(cruntbalanceValue) - Number(cashOutAmountValue)
//     if (Number(cruntbalanceValue) < Number(cashOutAmountValue)) {
//         alert('invalid amount')
//         return;
//     }


//     if (cashOutPinValue === '2026') {
//         alert('success')
//         cruntbalanceElo.innerText = newBlance;
//     } else {
//         alert('invalid pin number')
//     }
// })