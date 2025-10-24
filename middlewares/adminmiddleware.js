export const authAdmin = (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({ message: "Unauthorized. Please log in as admin." });
  }
  next();
};
