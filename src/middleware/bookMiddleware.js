export const bookMiddleware = (req, res, next) => {
  req.searchedValue = req.query.q || "";
  console.log("Middleware executed, search value:", req.searchedValue);
  next();
};
