import { serviceShorten } from "../service/service.shorten.js";

const controllerShorten = async (req, res) => {

  const { url } = req.body

  try {
    const shortenUrl = await serviceShorten(url)
    res.json(shortenUrl)

  } catch (error) {
    
    if(error.message.includes('fetch')) {
      return res.status(503).json({error: 'error connection server'})
    }

    return res.status(500).json({error: 'error internal server'})
  }
}

export { controllerShorten }