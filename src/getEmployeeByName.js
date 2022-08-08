const data = require('../data/zoo_data');
const { employees } = require('../data/zoo_data');

function getEmployeeByName(employeeName) {
  if (!employeeName) {
    return {};
  }

  return employees.find((colaboradores) => colaboradores.firstName === employeeName
  || colaboradores.lastName === employeeName);
}

module.exports = getEmployeeByName;
