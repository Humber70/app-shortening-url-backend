
const serviceShorten = async (url) => {

  const response = await fetch(process.env.CLEANURI_API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({url}),
  })
  
  const result = await response.json();
  return result
}

export {serviceShorten}