// ESERCIZIO 1

class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName
    this.lastName = _lastName
    this.age = _age
    this.location = _location
  }

  whoIsOlder = function (y) {
    if (this.age > y.age) {
      console.log("Utente 1 è più vecchio di Utente 2")
    } else {
      console.log("Utente 2 è più vecchio di Utente 1")
    }
  }
}

const utente1 = new User("Mimmo", "Rossi", 24, "Roma")
const utente2 = new User("Franco", "Rossi", 28, "Palermo")

utente1.whoIsOlder(utente2)

// ESERCIZIO 2

const nomeAnimaleInput = document.getElementById("nomeAnimale")
const nomeProprietarioInput = document.getElementById("nomeProprietario")
const tipoAnimaleInput = document.getElementById("tipoAnimale")
const specieAnimaleInput = document.getElementById("specieAnimale")
const form = document.querySelector("form")

class Animali {
  constructor(_petName, _firstName, _species, _breed) {
    this.petName = _petName
    this.firstName = _firstName
    this.species = _species
    this.breed = _breed
  }

  haveTheySameParent = function (y) {
    if (this.firstName === y.firstName) {
      console.log("Stesso padrone?", true)
    } else {
      console.log("Stesso padrone?", false)
    }
  }
}

const animale1 = new Animali("birillo", "Alessia", "gatto", "persiano")
const animale2 = new Animali("briciola", "Alessia", "cane", "dalmata")

animale1.haveTheySameParent(animale2)

form.addEventListener("submit", function (e) {
  e.preventDefault()
  const nomeCane = nomeAnimaleInput.value
  const nomeProprietario = nomeProprietarioInput.value
  const tipoAnimale = tipoAnimaleInput.value
  const specieAnimale = specieAnimaleInput.value

  const nuovoAnimaleSalvato = new Animali(
    nomeCane,
    nomeProprietario,
    tipoAnimale,
    specieAnimale,
  )

  const tabella = document.querySelector("table")
  tabella.innerHTML += `
            <tr>
                <td class="border border-1 border-light py-1 px-2">${nomeCane}</td>
                <td class="border border-1 border-light py-1 px-2">${nomeProprietario}</td>
                <td class="border border-1 border-light py-1 px-2">${tipoAnimale}</td>
                <td class="border border-1 border-light py-1 px-2">${specieAnimale}</td>
            </tr>`

  form.reset()
})
