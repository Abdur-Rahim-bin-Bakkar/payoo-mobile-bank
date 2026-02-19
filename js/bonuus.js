getElement('bonus-btn').addEventListener("click", function (e) {
    console.log('clidkc')

    let coupon = getValueFormInput('coupon');
    if (coupon === '500') {
        alert('add money successfully by coupon')
        let newBlance =getBalance() + 500
        setBalance(newBlance)

        let info = `<p class="text-[#080808c8] text-[15px]">Bonouse for Coupon <span class="text-primary font-semibold">${500}</span> TAKA Success to <span class="text-primary font-semibold"> 01873135444</span> </p> `
        let now = new Date();

        let day = now.getDate();
        let month = now.getMonth() + 1;
        let year = now.getFullYear();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let time = `<p class="text-[#080808c8] font-bold text-[15px]">date is: <span class="text-primary font-semibold"> ${day}-${month}-${year}</span> and time is <span class="text-primary font-semibold">${hours}:${minutes}</span></p>`
        historyAdd("Mobile Bank", info, time,newBlance)
        console.log()
    }
})