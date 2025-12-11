// 1) IN LINE (sconsigliato)
const handleInlineEvent = function (event) {
  console.log("INLINE EVENT FIRED", event);

  event.target.style.backgroundColor = "red";
  event.target.innerText = "cambiato";
};

// 2) APPLICATO TRAMITE METODO SUL NODO
const secondBtn = document.getElementById("second-btn");

secondBtn.addEventListener("click", function (event) {
  console.log("EVENT FIRED FROM ADDEVENTLISTENER", event);
});

// sintassi equivalente ma con funzione definita esternamente

const handleSecondMethod = function () {
  console.log("ANOTHER EVENT FIRED FROM ADDEVENTLISTENER");
};

// ⚠️ NON ESEGUIIRE *MAI* LA FUNZIONE!

// secondBtn.addEventListener("click", handleSecondMethod()); // ❌ ERRORE - la funzione si avvia SENZA ASPETTARE IL CLICK
secondBtn.addEventListener("click", handleSecondMethod, { once: true }); // ✅ in questo caso stiamo passando il RIFERIMENTO alla funzione, senza invocarla subito!

// con questo metodo possiamo associare infinite funzioni ad uno stesso elemento, NON SI SOVRASCRIVERANNO L'UNA SULL'ALTRA
// noterai in console che entrambi i console.log() si sono scatenati

// 3) TRAMITE PROPRIETA' SUL NODO - metodo veloce, ma senza le funzionalità del precedente
const thirdBtn = document.getElementById("third-btn");

thirdBtn.onclick = function () {
  console.log("EVENT FIRED FROM onclick PROPERTY");
};

const handleThirdMethod = function () {
  console.log("ANOTHER EVENT FIRED FROM onclick PROPERTY");
};

thirdBtn.onclick = handleThirdMethod; // anche qua NON devo usare le ()
// la funzione precedentemente associata a questo punto è stata SOVRASCRITTA
console.dir(thirdBtn);

const input = document.getElementById("test-input");
const eyeBtn = document.getElementById("eye-btn");

eyeBtn.onclick = function () {
  if (input.type === "text") {
    input.type = "password";
  } else {
    input.type = "text";
  }
};
// lanciare una funzione per ogni lettera premuta dentro al campo input
// la funzione si occuperà di modificare l'h1 nel suo testo, con il value dell'input (stringa)
// input.oninput = function (event) {
//   console.log(event);
//   console.log("input scatenato");
//   console.log(input.value);
//
//   const h1 = document.querySelector("h1");
//   h1.innerText = input.value;
// };

// questo evento lancia la funzione quando l'utente clicca all'esterno dell'input o se preme Enter
// input.onchange = function (event) {
//   console.log(event);
//   console.log("input scatenato");
//   console.log(input.value);

//   const h1 = document.querySelector("h1");
//   h1.innerText = input.value;
// };

// questo evento si scatena per ogni lettera premuta (anche tasti speciali), possiamo ascoltare quando viene premuto Enter
// per una gestione più precisa del momento in cui deve succedere l'azione
input.onkeyup = function (event) {
  console.log(event);
  console.log("input scatenato");
  console.log(input.value);

  //   entriamo qui dentro solo se e quando l'utente preme Enter
  if (event.key === "Enter") {
    // const h1 = document.querySelector("h1");
    // h1.innerText = input.value;

    // abbiamo sostituito il comportamento per generare un nuovo elemento nella pagina
    const newDiv = document.createElement("div");
    newDiv.innerText = input.value;

    // a questo nuovo elemento generato abbiamo associato un evento click che lo rimuoverà, se premuto
    newDiv.onclick = function (event) {
      event.target.remove();
    };

    document.body.appendChild(newDiv);
  }
};

const groupElements = document.getElementById("group-elements");

groupElements.onclick = function (event) {
  // console.log(event);
  // event è un'informazione che il browser ci fornisce in forma di oggetto
  // tra le varie cose dentro troviamo un riferimento sia dell'elemento cliccato in un contesto di gruppo,
  // oppure l'elemento stesso sul quale abbiamo associato l'evento

  console.log("TARGET", event.target); // il target dipende da quale elemento ho cliccato (ritorna il suo nodo, potenzialmente quello di un figlio)
  console.log("CURRENTTARGET", event.currentTarget); // sempre l'elemento PROPRIETARIO dell'evento (nel nostro caso è groupElements)

  event.currentTarget.style.backgroundColor = "red"; // in questo modo, indipendentemente da ciò che clicco, avrò sempre un effetto sul div esterno
};
