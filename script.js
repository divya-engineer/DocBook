function login(){
    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value;
    if(user && pass){
        localStorage.setItem("user",user);
        window.location.href="home.html";
    }else{
        alert("Please enter username and password");
    }
}
function book(){
    window.location.href="book.html";
}
function logout(){
    localStorage.clear();
    window.location.href="index.html";
}
function save(){
    let date=document.getElementById("date").value;
    if(date){
        localStorage.setItem("appointment",date);
        document.getElementById("result").innerText="Appointment booked on:"+date;
    }else{
        alert("please select a date");
    }
}