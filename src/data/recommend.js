// Local recommendation engine.
// Scores products by checking which tags appear in the user query.

export function scoreProduct(product, query) {
  const text = query.toLowerCase()
  const tagHits = product.tags.reduce(
    (score, tag) => score + (text.includes(tag) ? 2 : 0),
    0,
  )
  const typeHit = text.includes(product.type) ? 1 : 0
  const nameHit = text.includes(product.name.toLowerCase().split(' ')[0]) ? 1 : 0
  return tagHits + typeHit + nameHit
}

export function rankProducts(products, query) {
  return products
    .map((product) => ({ ...product, score: scoreProduct(product, query) }))
    .sort((a, b) => b.score - a.score)
}

export function pickRecommendation(products, query) {
  const ranked = rankProducts(products, query)
  const pick = ranked[0].score > 0 ? ranked[0] : products[1]
  const runnerUp = ranked.find((p) => p.id !== pick.id) || products[0]
  return { pick, runnerUp }
}
