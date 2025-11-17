export const validateUrl = (req, res, next) => {
  const { url } = req.body;

  if(!url || typeof url === 'number') {
    return res.status(400).json({error: 'bad request'})
  }

  next();
}