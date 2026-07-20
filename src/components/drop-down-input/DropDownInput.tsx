import styles from '../drop-down-input/DropDownInput.module.css'

function DropDownInput({value, onChange}) {

  return (
      <select
        className={styles.mainContainer}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="usd">🇺🇸 USD</option>
        <option value="eur">🇪🇺 EUR</option>
        <option value="rub">🇷🇺 RUB</option>
        <option value="kzt">🇰🇿 KZT</option>
        <option value="gbp">🇬🇧 GBP</option>
        <option value="cny">🇨🇳 CNY</option>
        <option value="jpy">🇯🇵 JPY</option>
        <option value="chf">🇨🇭 CHF</option>
        <option value="cad">🇨🇦 CAD</option>
        <option value="aud">🇦🇺 AUD</option>
        <option value="uah">🇺🇦 UAH</option>
        <option value="try">🇹🇷 TRY</option>
      </select>
  )
}

export default DropDownInput
