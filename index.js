function verify() {

event.preventDefault();

  user = username.value;
  passwd=password.value;

console.log("here",passwd)

  if (user.length <= 1 || user.length > 10) {
    
    alert("max 10 caractere svp!!");
    return false;
  } else {
     for (var i = 0; i < user.length; i++) {
    if (user.charAt(i) >= '0' && user.charAt(i) <= '9') {
      alert("Le nom d'utilisateur ne doit pas contenir de chiffres");
      return false;
    }
  }
}
 window.location.href = "home.html";
  return true;
}
