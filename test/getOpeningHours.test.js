const getOpeningHours = require('../src/getOpeningHours');

describe('Testes da função getOpeningHours', () => {
  it('Exibe mensagem de erro caso o dia passado como parâmetro não seja em inglês', () => {
    expect(() => getOpeningHours('segunda')).toThrow('The day must be valid. Example: Monday');
  });
  it('Exibe mensagem de erro caso o turno passado como parâmetro seja inválido', () => {
    expect(() => getOpeningHours('Monday', '10:50-NM').toThrow('The abbreviation must be \'AM\' or \'PM\''));
  });
  it('Exibe mensagem de erro caso a hora passada como parâmetro exceda a quantia esperada', () => {
    expect(() => getOpeningHours('Monday', '13:50-AM')).toThrowError(new Error('The hour must be between 0 and 12'));
  });
  it('Exibe mensagem de erro caso os minutos passados como parâmetro excedam a quantia esperada', () => {
    expect(() => getOpeningHours('Monday', '09:70-AM')).toThrowError(new Error('The minutes must be between 0 and 59'));
  });
  it('Exibe um objeto contendo todos os dias e horários que o zoológico está aberto quando não passar parâmetro', () => {
    expect(getOpeningHours()).toEqual({
      Tuesday: { open: 8, close: 6 },
      Wednesday: { open: 8, close: 6 },
      Thursday: { open: 10, close: 8 },
      Friday: { open: 10, close: 8 },
      Saturday: { open: 8, close: 10 },
      Sunday: { open: 8, close: 8 },
      Monday: { open: 0, close: 0 },
    });
  });
  it('Exibe a infomação de que o zoológico está fechado, quando inserido as informações equivalentes', () => {
    expect(getOpeningHours('Monday', '09:00-AM')).toBe('The zoo is closed');
  });
  it('Exibe a infomação de que o zoológico está aberto, quando inserido as informações equivalentes', () => {
    expect(getOpeningHours('Tuesday', '09:00-AM')).toBe('The zoo is open');
  });
  it('Exibe a infomação de que o zoológico está fechado, quando inserido as informações equivalentes', () => {
    expect(getOpeningHours('Wednesday', '09:00-PM')).toBe('The zoo is closed');
  });
});
