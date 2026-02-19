function getValueFormInput(id) {
    let input = document.getElementById(id);
    let value = input.value;
    return value;
}
function getValueFormElement(id) {
    let element = document.getElementById(id);
    let value = element.innerText;
    return value;
}
function getElement(id) {
    let element = document.getElementById(id);
    return element
}
function getBalance() {
    let blanceElo = document.getElementById('balance')
    let blanceValue = blanceElo.innerText;
    return Number(blanceValue)
}
function setBalance(amount) {
    let blanceElo = document.getElementById('balance')
    blanceElo.innerText = amount;
}


function showOnly(id,idForborder) {

    //for hidden section 
    let addmoney = getElement('addmoney');
    let cashout = getElement('cashout');
    let transfer = getElement('transfer')
    let bonus = getElement('bonus')
    let payBill = getElement('payBill')
    let historyContainer = getElement('History-container')

    addmoney.classList.add('hidden')
    cashout.classList.add('hidden')
    transfer.classList.add('hidden')
    bonus.classList.add('hidden')
    payBill.classList.add('hidden')
    historyContainer.classList.add('hidden')

    let show = getElement(id);
    show.classList.toggle('hidden')

}


function historyAdd(bank, infor, time,balance) {
    let hitoryCardContainer = getElement('history-card-container');
    let div = document.createElement('div')
    div.innerHTML = `

    <div class="card bg-base-100 p-3 flex-row items-center justify-between ">
                <div class="flex flex-row gap-5 items-center pr-5">
                    <div class="bg-[#08080821] p-2 rounded-full">
                        <img src="../assets/opt-1.png" alt="" class="">
                    </div>
                    <div class="">
                        <h1 class="text-[#080808c8] font-semibold text-[18px]">Bank Name :<span class="text-primary font-semibold"> ${bank}</span></h1>

                        <p>${infor}</p>                   

                        <p> your Balance is now <span  class="text-primary font-semibold>${balance} </span> to <span  class="text-primary font-semibold>${balance} </span></p>

                        <p">${time}</p>
                    </div>
                </div>
                <i class="fa-solid fa-ellipsis-vertical absolute top-6 right-5"></i>
            </div>
    
    `

    hitoryCardContainer.append(div)
}



// function addBorder(id){
//     let element = getElement(id);
//     element.style.border = '1px solid '
// }