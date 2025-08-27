const validPin = 1234

// toggling feature

document.getElementById("add-money-feature").addEventListener("click", function(){
    document.getElementById("cashout-div").style.display = "none"
    document.getElementById("addmoney-div").style.display = "block"
})

document.getElementById("out-money-feature").addEventListener("click", function(){
    document.getElementById("cashout-div").style.display = "block"
    document.getElementById("addmoney-div").style.display = "none"
})

// add money feature
document.getElementById("add-money-btn").
addEventListener("click", function(e){
    e.preventDefault()
    const bank = document.getElementById("bank").value;
    const accNo = document.getElementById("acc").value;
    const amount = parseInt(document.getElementById("amount").value)
    const inputPin = parseInt(document.getElementById("pin2").value)
    const currentBal = parseInt(document.getElementById("currentBal").innerText)

    if (accNo.length < 11){
        alert("Invalid Account Number")
        return;
    }
    if (inputPin !== validPin){
        alert ("!!!!!!!wrong password!!!!!!")
        return;
    }

    const totalNewBalance = currentBal + amount;

    document.getElementById("currentBal").innerText = totalNewBalance;
})


// cash out feature

document.getElementById("out-money-btn").
addEventListener("click", function(e){
    e.preventDefault()
    const agentNo = document.getElementById("agent-no").value;
    const amountOut = document.getElementById("amount-out").value;
    const pinOut = parseInt(document.getElementById("pin-out").value)
    
    const currentBal = parseInt(document.getElementById("currentBal").innerText)

    if (agentNo.length < 11){
        alert("Invalid Account Number")
        return;
    }
    if (pinOut !== validPin){
        alert ("!!!!!!!wrong password!!!!!!")
        return;
    }

    const totalNewBalance = currentBal - amountOut;

    document.getElementById("currentBal").innerText = totalNewBalance;
})