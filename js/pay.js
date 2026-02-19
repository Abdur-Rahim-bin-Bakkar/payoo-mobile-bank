getElement('paybtn').addEventListener("click", function(e){
    const bank = getValueFormInput('bankSelectToPay');
    if(bank === 'faka'){
        alert('first select a bank');
        return;
    }
    let oldbalance = getBalance()
    let number = getValueFormInput('pay-number')
    if(number.length !== 11){
        alert('invalid number')
        return;
    }

    if(getValueFormInput('pay-pin') === '2026'){
        alert('pay success full')
 
       let newBlance = getBalance()- Number(getValueFormInput('addamount'))
        setBalance(newBlance)

         let info = `<p class="text-[#080808c8] text-[15px]">Pay Bill <span class="text-primary font-semibold">${getValueFormInput('addamount')}</span> TAKA Success to <span class="text-primary font-semibold"> ${number}</span> </p> `
        let now = new Date();

        let day = now.getDate();
        let month = now.getMonth() + 1;
        let year = now.getFullYear();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let time = `<p class="text-[#080808c8] font-bold text-[15px]">date is: <span class="text-primary font-semibold"> ${day}-${month}-${year}</span> and time is <span class="text-primary font-semibold">${hours}:${minutes}</span></p>`
        historyAdd(bank, info, time,newBlance)
        console.log(oldbalance)
        
    }else{
        alert('invalid pin number')
    }
})