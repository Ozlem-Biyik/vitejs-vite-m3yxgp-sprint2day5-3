const { arabaStogu } = require('./arabaStogu.js');

const calculateRevenue = (carFeature, sellerType) => {
  return carFeature

    .filter((car) => car['seller_type'] === sellerType)
    .reduce((totalRevenue, car) => totalRevenue + car['selling_price'], 0);
};

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = calculateRevenue;
