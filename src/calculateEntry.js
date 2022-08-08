const { prices } = require('../data/zoo_data');
const data = require('../data/zoo_data');

function countEntrants(entrants) {
  const quantidadeVisitantes = { child: 0, adult: 0, senior: 0 };

  entrants.forEach((visitantes) => {
    if (visitantes.age < 18) {
      quantidadeVisitantes.child += 1;
    } else if (visitantes.age >= 18 && visitantes.age < 50) {
      quantidadeVisitantes.adult += 1;
    } else {
      quantidadeVisitantes.senior += 1;
    }
  });

  return quantidadeVisitantes;
}

function calculateEntry(entrants) {
  if (!entrants || Object.values(entrants).length === 0) {
    return 0;
  }

  const { child, adult, senior } = countEntrants(entrants);
  return prices.child * child + prices.adult * adult + prices.senior * senior;
}

module.exports = { calculateEntry, countEntrants };
