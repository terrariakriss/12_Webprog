const URL = "https://nodejs118.dszcbaross.edu.hu/api/auth";

// --- változók ---
//a változók a regisztrációhoz
const regName = document.querySelector("#regName");
const regEmail = document.querySelector("#regEmail");
const regPsw = document.querySelector("#regPsw");
const regBtn = document.querySelector("#regBtn");

//Változók a bejelentkezéshez
const loginEmail = document.querySelector("#loginEmail");
const loginPsw = document.querySelector("#loginPsw");
const loginBtn = document.querySelector("#loginBtn");
const testBtn = document.querySelector("#testLoginBtn");
const logoutBtn = document.querySelector("#logoutBtn");


//--- események ---
//regisztráció esemény
regBtn.addEventListener("click", register);

//login esemény
loginBtn.addEventListener("click", login);

//test esemény
testBtn.addEventListener("click", testLogin);

//logout esemény
logoutBtn.addEventListener("click", logout);

// --- függvények ---
// a regisztráció függvénye
async function register() {
    const name = regName.value;
    const email = regEmail.value;
    const psw = regPsw.value;

    //console.log(name, email, psw);

    try{
        const res = await fetch(`${URL}/register`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({ name, email, psw })
        })
        
        const data = await res.json()
        console.log(data);

        if(!res.ok){
            alert('hiba');
        }

        const regMessage = document.querySelector("#registerMessage");
        regMessage.textContent = data.message;
    } catch (error) {
        console.log(`Nem sikerült kapcsolódni a szerverhez: ${error}`);
    }
}

//login 
async function login() {
    const email = loginEmail.value;
    const psw = loginPsw.value;

    try {
        const res = await fetch(`${URL}/login`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({ email, psw })
        })
    } catch (error) {
        console.log(`Nem sikerült kapcsolódni a szerverhez: ${error}`);
    }
}

//test
async function testLogin() {

}

//logout 
async function logout() {

}