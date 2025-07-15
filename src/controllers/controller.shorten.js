import { serviceShorten } from "../service/service.shorten.js";

const controllerShorten = async (req, res) => {

  const { url } = req.body
  if(!url) return res.status(400).json({message: 'bad request'})

  try {
    const shortenUrl = await serviceShorten(url)
    res.json({shortenUrl})

  } catch (error) {
    console.log('error')
  }
}

export { controllerShorten }