const data = require('../data/zoo_data');
const { species } = require('../data/zoo_data');
const { hours } = require('../data/zoo_data');

function semana(dia) {
  if (dia === 'Monday') {
    return {
      officeHour: 'CLOSED',
      exhibition: 'The zoo will be closed!',
    };
  }

  return {
    officeHour: `Open from ${hours[dia].open}am until ${hours[dia].close}pm`,
    exhibition: species.filter((especies) => especies.availability.includes(dia))
      .map((especies) => especies.name),
  };
}

function getSchedule(scheduleTarget) {
  if (species.map((especie) => especie.name).includes(scheduleTarget)) {
    return species.find((specie) => specie.name === scheduleTarget).availability;
  }

  if (Object.keys(hours).includes(scheduleTarget)) {
    const cronograma = {};
    cronograma[scheduleTarget] = semana(scheduleTarget);
    return cronograma;
  }

  return Object.keys(hours).reduce((acc, curr) => {
    acc[curr] = semana(curr);
    return acc;
  }, {});
}

module.exports = getSchedule;
