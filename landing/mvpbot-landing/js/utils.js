export const TOKEN_PRICE_RUB = 0.33;

export function calculateTokens() {
  const displayEl = document.getElementById('token-calc-display');
  if (!displayEl) return;
  
  const tokens = Math.floor(990 / TOKEN_PRICE_RUB);
  // Formatting with space: 3000 -> 3 000
  const tokensStr = tokens.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  
  displayEl.innerHTML = `990 ₽ ÷ ${TOKEN_PRICE_RUB} ₽ = <br><strong>${tokensStr} токенов</strong>`;
}
