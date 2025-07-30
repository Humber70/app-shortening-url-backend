
const serviceShorten = async (url) => {
try {
  const response = await fetch(process.env.CLEANURI_API_URL, {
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