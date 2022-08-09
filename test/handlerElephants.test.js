const handlerElephants = require('../src/handlerElephants');

describe('Testes da função HandlerElephants', () => {
  it('Retorna undefined quando não é passado parâmetro para a função', () => {
    expect(handlerElephants()).toBe(undefined);
  });

  it('Retorna mensagem de aviso de parâmetro inválido ao receber um que não seja string', () => {
    expect(handlerElephants(7)).toBe('Parâmetro inválido, é necessário uma string');
  });

  it('Retorna a quantidade de Elefantes ao passar count como parâmetro', () => {
    expect(handlerElephants('count')).toBe(4);
  });
  it('Retorna a média da idade dos elefantes ao passar averageAge como parâmetro', () => {
    expect(handlerElephants('averageAge')).toBe(10.5);
  });
  it('Retorna os nomes dos elefantes ao passar names como parâmetro', () => {
    expect(handlerElephants('names')).toEqual(['Ilana', 'Orval', 'Bea', 'Jefferson']);
  });
  it('Retorna null se o parametro passado não constar no banco de dados dos elefantes', () => {
    expect(handlerElephants('peso')).toBeNull();
  });
  it('Retorna a localização do habitat dos elefantes ao passar location como parâmetro', () => {
    expect(handlerElephants('location')).toBe('NW');
  });
  it('Retorna a popularidade dos elefantes ao passar popularity como parâmetro', () => {
    expect(handlerElephants('popularity')).toBe(5);
  });
});
