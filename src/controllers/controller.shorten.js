import { serviceShorten } from "../service/service.shorten.js";

const controllerShorten = async (req, res) => {

  const { url } = req.body
  if(!url) return res.status(400).json({message: 'bad request'})

  try {
    const shortenUrl = await serviceShorten(url)
    if(!shortenUrl.result_url) {
      res.status(500).json({message: 'error in server'})
    }
    else {
      res.json({shortenUrl})
    }

  } catch (error) {
    console.log('error')
  }
}

export { controllerShorten }