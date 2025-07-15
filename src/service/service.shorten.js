const URL_API_SERVICE = 'https://cleanuri.com/api/v1/shorten'

const serviceShorten = async (url) => {
try {
  const response = await fetch(URL_API_SERVICE, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: `url=${encodeURIComponent(url)}`
  })

  const result = await response.json();
  return result

} catch (error) {
  console.error(error);
}
finally {console.info('finished service')}
}

export {serviceShorten}