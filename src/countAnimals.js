const data = require('../data/zoo_data');
const { species } = require('../data/zoo_data');

function countAnimals(animal) {
  if (!animal) {
    const todosAnimais = {};
    species.forEach((especie) => {
      todosAnimais[especie.name] = especie.residents.length;
    });
    return todosAnimais;
  }

  if (!animal.sex) {
    return species.find((specie) => specie.name === animal.specie).residents.length;
  }

  return species.find((specie) => (specie.name === animal.specie))
    .residents.filter((residentes) => residentes.sex === animal.sex).length;
}

module.exports = countAnimals;
