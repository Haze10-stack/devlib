const isCustomer = (req, res, next) => {
  if (req.session && req.session.role === 'customer') {
    return next();
  }
  return res.status(403).json({ error: 'Access denied. Customer role required.' });
};

const isSeller = (req, res, next) => {
  if (req.session && req.session.role === 'seller') {
    return next();
  }
  return res.status(403).json({ error: 'Access denied. Seller role required.' });
};

module.exports = { isCustomer, isSeller };