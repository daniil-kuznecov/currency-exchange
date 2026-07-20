import styles from './RightBoard.module.css'

import DropDownInput from '../../drop-down-input/DropDownInput'
import ValueInput from '../../value-input/ValueInput'
import { useState } from 'react'

import { otladka } from '../../../store/curr-rates/Rates'

function RightBoard() {

  const [fromCurrency, setFromCurrency] = useState('usd')
  const [toCurrency, setToCurrency] = useState('eur')
  const [amount, setAmount] = useState<number>()

  const handleChange = () => {
    otladka(fromCurrency, toCurrency, amount)
  }

  return(
    <div className={styles.mainContainer}>
        <p className={styles.name}>Currency calculator</p>
        <div className={styles.contentContainer}>
          <div className={styles.app}>
            <div className={styles.leftContent}>
              <p className={styles.sign}>Current currency</p>
              <p className={styles.sign}>Count</p>
              <p className={styles.sign}>Preferred currency</p>
            </div>
            <div className={styles.rightContent}>
              <DropDownInput 
                value={fromCurrency} 
                onChange={setFromCurrency} 
              />
              <ValueInput
                value={amount}
                onChange={setAmount}
              />
              <DropDownInput 
                value={toCurrency} 
                onChange={setToCurrency} 
              />
            </div>
          </div>
        <button
          className={styles.button}
          onClick={handleChange}
        >
          Exchange
        </button>
      </div>
    </div>
  )
}

export default RightBoard
