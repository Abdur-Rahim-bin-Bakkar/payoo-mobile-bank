
document.getElementById('login-btn').addEventListener('click', function (e) {
    const userNumber = document.getElementById('user-number');
    const userPin = document.getElementById('user-pin')

    const number = userNumber.value;
    const pin = userPin.value;
    if(number === "01873135444" && pin === "2026" ){
        window.location.assign("more html/home.html")

    }
    else{
        alert('wrong')
    }
})