const { arabaStogu } = require('./arabaStogu.js');

const calculateRevenue = require('./index.js');
// const calculateRevenue = require('./solution.js');

describe('Arabaların Kimden Alındığına Göre Satış Gelirleri Toplamı Testleri', () => {
  const result_sahibinden = calculateRevenue(arabaStogu, 'Sahibinden');
  const result_galeri = calculateRevenue(arabaStogu, 'Galeri');
  const funcStr = calculateRevenue.toString().replaceAll(' ', '');

  test('Fonksiyonun dönüş değeri number mı?', () => {
    expect(typeof result_sahibinden).toBe('number');
  });

  test('Volvo Kurallarına dikkat edilmiş mi? .filter() metodu kullanılmış mı?', () => {
    expect(funcStr.includes('.filter(')).toBe(true);
  });

  test('Volvo Kurallarına dikkat edilmiş mi? .reduce() metodu kullanılmış mı?', () => {
    expect(funcStr.includes('.filter(')).toBe(true);
  });

  test('Volvo Kurallarına dikkat edilmiş mi? Metodlara gönderilen fonksiyonlar arrow function olarak yazılmış mı?', () => {
    expect(funcStr.includes('=>')).toBe(true);
  });

  test("Sahibinden'den takas alınan araçlar için doğru geliri dönüyor mu?", () => {
    expect(result_sahibinden).toBe(41499998);
  });

  test("Galeri'den takas alınan araçlar için doğru geliri dönüyor mu?", () => {
    expect(result_galeri).toBe(51787999);
  });
});
