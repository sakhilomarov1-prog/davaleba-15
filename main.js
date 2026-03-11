function checkUser() {

    let name = prompt("შეიყვანეთ თქვენი სახელი:");
    let password = prompt("შეიყვანეთ თქვენი პაროლი:");

    if (name === "admin" && password === "1234") {
        console.log("გამარჯობა Admin");
    } else {
        console.log("გამარჯობა სტუმარო");
    }

}

checkUser();