let user ={
    money:100
}
let information=[ 
]


let asck = prompt("Do you want sign up or login or exit");

if (asck.toLowerCase() == "sign up") {

    let nom = prompt("Enter your name").trim();

    while (nom.length < 5) {
        nom = prompt("Khas nom ikon fih 5 caractères au minimum").trim();
    }
   
     
    
    while (nom !== nom.charAt(0).toUpperCase() + nom.slice(1).toLowerCase() ) {
        nom = prompt("Khas lharf lawel ikon majuscule").trim();
    }
   nom.split("").map(e=>{
    
        if(e == " "){
            nom =prompt("kas hta last name ikon majuscul")
        }
      }

      ) 
      
    while(/[/*%$?]/.test(nom)){
        nom =prompt(" makhaskch dir caracter")
    }
       

        let email=prompt("enter email").trim().toLocaleLowerCase()
        while(email.includes(" ") || email.length<10){
            email=prompt(" khas ikon fi 10 caracter bla espace")
        }
        while(/[/*%$?]/.test(email) || email.split("@").length !== 2 ){
            email=prompt(" kas email ikon fi @ whda o matkonch fih hta chi karacter akh")
        }

        let age =prompt(" enter age").trim()
        while( age.length ==0 || age.length>=3){
            age=prompt(" kas age ikon fih 3la a9al 1 o max 2")
        } 
        
       while(isNaN(age)  ){
            age=prompt(" khask tktab age  number")
       }

       let passworde=prompt(" enter passwworde").trim()
       while(passworde.length <7){
        passworde=prompt(" khask dir fiha 3a a9al 7 caeacter")
       }
           const Digit = () => (passworde.match(/\d/g) || []).length === 1
       while(!Digit){
        passworde=prompt("kask dir wahd ra9m")
       }
       let carcter=["$","%","/",":" ,"+","-","#"]
      let includ= carcter.some(e=> passworde.includes(e)
       )
       if(!includ){
              passworde=prompt(" kask tkab 3al a9al caeater wahd")
       }
       let confirme = prompt("conform password")
       while( confirme != passworde){
        confirme =prompt(" email machi bhal bhal")
       }
   
        user.nome=nom
       user.agee=age
        user.emaile=email
      user.psswordee=passworde
    information.push(user)
    console.log(information)
} else if (asck.toLowerCase() == "login") {
  
  let emailee=prompt(" enter email")
   let motpass=prompt(" enter password")
   let confermemail= information.some(e=> e.emaile === emailee)
   let confermmotpass= information.some(e => e.passworde == motpass)
   if( !confermemail || !confermmotpass){
     console.log(" 3nda eail ola mot de pass ghalat")
     console.log(" welcome to your compt")
    let chechepassword= confirm(" bghit tbad l pass word")
    if(chechepassword){
        let newpassword= prompt(" enter new passwword")
        information.some(e=> {
        if( e.passwordee == motpass){
            e.passwordee = newpassword
        }
        })
    }
     console.log(information)
}
    
  
} else {
    console.log("Chokran");
}
 // * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:


// ### First Project JavaScript:

// ## 1 - Instructions:
// - Create a folder named: first_project_js_firstName_lastName
// - Create a repository with the same name as the folder
// - Adhere to the folder structure
// - Individual work
// - Minimum of 10 commits
// - Deadline: One day
// - Use of object classes, arrays, functions, prompts, etc.

// ## 2 - Project Objective:
// - Create a JavaScript program that simulates logging into a bank account using only the console to interact with the user.

// ## 3 - Instructions:
// - Account Creation and Management:
//     + Allow the user, via prompts, to choose between signing up, logging in, or changing the password.
//     + If the user only writes "exit," they exit the current process, and the choice question is asked again.
//         * If the user chooses to sign up, here are the details they must enter:
//             # Name (Full):
//             - Check for leading or trailing spaces.
//             - The first letter should be capitalized.
//             - After each space, the first letter should remain capitalized.
//             - Check that all other characters are in lowercase.
//             - Do not save the Name if it has less than 5 characters (excluding spaces).
//             - Do not save the Name if it contains numbers, "@", or similar special characters.

//             # Email:
//             - Check for leading or trailing spaces.
//             - Convert all letters to lowercase.
//             - Do not save the Email if it has spaces in the middle.
//             - Do not save the Email if it has fewer than 10 characters (excluding spaces).
//             - Do not save the Email if it does not contain exactly one "@" symbol.
//             - Ensure the email is unique.

//             # Age:
//             - Check for leading, trailing, or middle spaces.
//             - Verify that only digits are entered.
//             - Do not save the Age if it has 0 characters, or if it has 3 characters or more.

//             # Password:
//             - Check for leading or trailing spaces.
//             - Do not save the Password if it has spaces in the middle.
//             - Require at least one special character from the set: ["@", "#", "-", "+", "*", "/"].
//             - Require at least 7 characters to confirm the password.

//             # Password_confirmed:
//             - The user must re-enter their exact password; otherwise, they are blocked.

//         * If the user chooses to log in, here are the details they must enter:
//             # Email:
//             - Check if the email exists in our Database.
            
//             # Password:
//             - Check if the entered password is associated with the previously entered email.

//         * If the user chooses to change the password:
//             - They must enter their existing Email in the Database.

//         * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:
//             # Logout:
//             - If the user chooses this option, they are logged out and offered the option, as at the beginning, to sign up, log in, or change the password.
            
//             # Withdraw Money:
//             - If the user chooses this option, they can withdraw an amount from their bank (not exceeding the available amount).
            
//             # Deposit Money:
//             - If the user chooses this option, they can deposit the desired amount (not exceeding 1000 dirhams).
            
//             # Take a Loan:
//             - If the user chooses this option, they can take a loan up to 20% of what they already have.
//             - They receive an additional 20%, but lose 10% with each login until reaching the amount of their loan.
            
//             # Invest:
//             - If the user chooses this option, they can invest any amount in the bank.
//             - Upon the next login, they will receive 20% of their investment each time until reaching 120% (earning 20% on each investment).
            
//             # History:
//             - Ability to view the entire transaction history.