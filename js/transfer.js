document.getElementById('transfer-btn').addEventListener("click",function(e){
    let transferNumber = getValueFormInput('transfer-number')
    if(transferNumber.length!==11){
        alert('invalid number');
        return;
    }
    let amount = getValueFormInput('transfer-amount');
    let crueentBalance = getBalance();
    let pin = getValueFormInput('transfer-pin');
    if(pin === '2026'){
        alert('transfer successfully send')
        let newBlance = crueentBalance - Number(amount)
        setBalance(newBlance)


         let info = `<p class="text-[#080808c8] text-[15px]">Money Transger <span class="text-primary font-semibold">${amount}</span> TAKA Success to <span class="text-primary font-semibold"> ${transferNumber}</span> </p> `
        let now = new Date();

        let day = now.getDate();
        let month = now.getMonth() + 1;
        let year = now.getFullYear();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let time = `<p class="text-[#080808c8] font-bold text-[15px]">date is: <span class="text-primary font-semibold"> ${day}-${month}-${year}</span> and time is <span class="text-primary font-semibold">${hours}:${minutes}</span></p>`
        historyAdd("Mobile bank", info, time,newBlance)
    }
    else{
        alert('invalid pin')
    }
})