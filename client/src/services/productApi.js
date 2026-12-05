const API_URL = '/api/products'

function mapProduct(product) {
  const gallery = (product.images ?? []).map((image) => ({
    src: image.src,
    label: image.label,
  }))

  return {
    ...product,
    id: String(product._id),
    imageSrc: gallery[0]?.src ?? '',
    gallery,
  }
}

async function readResponse(response) {
  const body = await response.json()
  if (!response.ok || !body.success) {
    throw new Error(body.message || `Request failed with status ${response.status}`)
  }
  return body.data
}

export async function fetchProducts(signal) {
  const response = await fetch(API_URL, { signal })
  const products = await readResponse(response)
  return products.map(mapProduct)
}
