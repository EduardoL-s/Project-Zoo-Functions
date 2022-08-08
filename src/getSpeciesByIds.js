const data = require('../data/zoo_data');
const { species } = require('../data/zoo_data');

function getSpeciesByIds(ids, ids2) {
  return species.filter((animais) => animais.id === ids || animais.id === ids2);
}

module.exports = getSpeciesByIds;
