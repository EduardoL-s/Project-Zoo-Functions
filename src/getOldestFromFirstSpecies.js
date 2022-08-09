const data = require('../data/zoo_data');
const { employees } = require('../data/zoo_data');

function getOldestFromFirstSpecies(id) {
  const responsavel = employees.find((tratador) => tratador.id === id).responsibleFor[0];
  return Object.values(data.species.find((animalVelho) => animalVelho.id === responsavel)
    .residents.sort((a, b) => b.age - a.age)[0]);
}

module.exports = getOldestFromFirstSpecies;
