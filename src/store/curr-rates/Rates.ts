import type { CurrencyRates } from "../../types/RatesTypes"

export const RatesValue: CurrencyRates = {
  usd: 87.50,
  eur: 95.30,
  rub: 1,
  kzt: 0.19,
  gbp: 113.20,
  cny: 12.10,
  jpy: 0.58,
  chf: 98.70,
  cad: 64.20,
  aud: 58.40,
  uah: 2.35,
  try: 2.65,
}

export const otladka = (fromCurrency: string, toCurrency: string, amount: number) => {
  console.log(fromCurrency)
  console.log(toCurrency)
  console.log(amount)
  const currentRate = RatesValue[fromCurrency as keyof typeof RatesValue]
  const step1 = amount * currentRate
  const targetRate = RatesValue[toCurrency as keyof typeof RatesValue]
  const step2 = step1 / targetRate
  console.log(step2.toFixed(2))
}
