// login button functionality
document.getElementById('login-btn')
.addEventListener('click', function(e){
    e.preventDefault()
    console.log("Clicked!")

    const mobileNum = 12345
    const pinNum = 123456

    const getNum = document.getElementById("mobile-number").value
    const intNum = Number(getNum)
    const getPin = document.getElementById('pin').value
    const intPin = Number(getPin)
    console.log(intNum, intPin)
    if (intNum === mobileNum && intPin === pinNum) {
        window.location.href="./home.html"
    }

    else{
        alert("Nooooooo, Invalid credentials......")
    }
})