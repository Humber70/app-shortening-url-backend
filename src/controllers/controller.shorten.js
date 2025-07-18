import { serviceShorten } from "../service/service.shorten.js";

const controllerShorten = async (req, res) => {

  const { url } = req.body
  if(!url) return res.status(400).json({message: 'bad request'})

  try {
    const shortenUrl = await serviceShorten(url)
    if(!shortenUrl) res.json({
      shortenUrl: {
        result_url: ':( something went wrong'
      }
        
    })
    res.json({shortenUrl})

  } catch (error) {
    console.log('error')
  }
}

export { controllerShorten }