document.getElementById('addmoneyBtn').addEventListener("click", function (e) {
    const bankSelect = getValueFormInput("bankSelect");
    if (bankSelect === 'Select A Bank') {
        alert('first select a bank')
        return;
    }
    let number = getValueFormInput('addmoney-number');
    if (number.length !== 11) {
        alert('invalid number')
        return;
    }
    let amount = getValueFormInput('addmoney-amount')
    console.log(amount)
    let pin = getValueFormInput('addmoney-pin')

    if (pin === "2026") {
        alert('add money successfully')
        let newBlance = getBalance() + Number(amount);
        setBalance(newBlance)


        let info = `<p class="text-[#080808c8] text-[15px]">ADD Money <span class="text-primary font-semibold">${amount}</span> TAKA Success to <span class="text-primary font-semibold"> ${number}</span> </p> `
        let now = new Date();

        let day = now.getDate();
        let month = now.getMonth() + 1;
        let year = now.getFullYear();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let time = `<p class="text-[#080808c8] font-bold text-[15px]">date is: <span class="text-primary font-semibold"> ${day}-${month}-${year}</span> and time is <span class="text-primary font-semibold">${hours}:${minutes}</span></p>`
        historyAdd(bankSelect, info, time,newBlance)
    }
    else {
        alert('invalid pin')
    }
})