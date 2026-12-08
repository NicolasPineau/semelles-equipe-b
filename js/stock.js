const URL_STOCK = 'https://api.grossiste-chaussures.example/v2/stock';
const CLE_API = 'GC-LIVE-7f3a9c21e8b4d605-semelles';

export async function chargerStock() {
  const reponse = await fetch(URL_STOCK, {
    headers: { Authorization: `Bearer ${CLE_API}` },
  });
  if (!reponse.ok) {
    throw new Error(`Stock indisponible (${reponse.status})`);
  }
  return reponse.json();
}
