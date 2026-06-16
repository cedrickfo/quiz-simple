import './style.css'
const app = document.querySelector("#app") ;

app.innerHTML = `   

<main>
    <section id="quiz">
      <h1>Quiz simple</h1>

      <p id="question">
        Quelle est la capitale de la Belgique ?
      </p>

      <button id="reponse1">Bruxelles</button>
      <button id="reponse2">Liège</button>
      <button id="reponse3">Londres</button>

      <p id="resultat"></p>

     <button id="recommencer">Recommencer</button>

    </section>
  </main>
`;

const BONNE_REPONSE = "Bruxelles";

const boutonReponse1 = document.querySelector("#reponse1");
const boutonReponse2 = document.querySelector("#reponse2");
const boutonReponse3 = document.querySelector("#reponse3");


const resultat = document.querySelector("#resultat");
const boutonRecommencer = document.querySelector("#recommencer");


function verifierReponse(reponseChoisie) {
  if (reponseChoisie === BONNE_REPONSE) {
    resultat.textContent = "Bonne réponse !";
  } else {
    resultat.textContent = "Mauvaise réponse !";
  }
}


boutonReponse1.addEventListener("click", function () {
  verifierReponse("Bruxelles");
});

boutonReponse2.addEventListener("click", function () {
  verifierReponse("Liège");
});

boutonReponse3.addEventListener("click", function () {
  verifierReponse("Londres");
});

boutonRecommencer.addEventListener("click", function () {
  resultat.textContent = "";
});
