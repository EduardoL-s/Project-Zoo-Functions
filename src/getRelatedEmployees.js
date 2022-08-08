const data = require('../data/zoo_data');
const { employees } = require('../data/zoo_data');

function isManager(id) {
  return employees.some((gerente) => gerente.managers.includes(id));
}

function getRelatedEmployees(managerId) {
  if (isManager(managerId) === true) {
    return employees.filter((liderados) => liderados.managers.includes(managerId))
      .map((liderados) => `${liderados.firstName} ${liderados.lastName}`);
  }
  throw new Error('O id inserido não é de uma pessoa colaboradora gerente!');

}

module.exports = { isManager, getRelatedEmployees };
