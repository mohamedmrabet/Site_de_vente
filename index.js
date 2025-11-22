function verifier() {
  event.preventDefault();

  const user = username.value;
  const passwd = password.value;

  console.log("here", passwd);

  if (user.length <= 1 || user.length > 10) {
    alert("max 10 caractere svp!!");
    return false;
  } else {
    for (var i = 0; i < user.length; i++) {
      if (user.charAt(i) >= "0" && user.charAt(i) <= "9") {
        alert("Le nom d'utilisateur ne doit pas contenir de chiffres");
        return false;
      }
    }
  }
  window.location.href = "home.html";
  return true;
}

function validation() {
  event.preventDefault();

  nom = nom1.value;
  prenom = prenom1.value;
  email = email1.value;
  confirmEmail = confirm_email1.value;
  password = password1.value;
  adresse = adresse1.value;
  ville = ville1.value;
  telephone = telephone1.value;
  const sexe = document.querySelector('input[name="sexe"]:checked');
  const newsletter = document.querySelector('input[name="newsletter"]:checked');

  if (
    !nom ||
    !prenom ||
    !email ||
    !confirmEmail ||
    !password ||
    !adresse ||
    !ville ||
    !telephone
  ) {
    alert("Veuillez remplir tous les champs !");
    return false;
  }

  if (!sexe) {
    alert("Veuillez sélectionner votre sexe !");
    return false;
  }

  if (!newsletter) {
    alert("Veuillez répondre à la newsletter !");
    return false;
  }

  if (email !== confirmEmail) {
    alert("Les emails ne correspondent pas !");
    return false;
  }

  alert("Vos réponses sont confirmées !");
  window.location.reload();
  return true;
}

function annuler() {
  window.location.reload();
}
