import styles from './RightBoard.module.css'

import DropDownInput from '../../drop-down-input/DropDownInput'
import ValueInput from '../../value-input/ValueInput'

function RightBoard() {
  return(
    <div class={styles.mainContainer}>
        <p class={styles.name}>Currency calculator</p>
        <div class={styles.contentContainer}>
          <div class={styles.app}>
            <div class={styles.leftContent}>
              <p class={styles.sign}>Current currency</p>
              <p class={styles.sign}>Count</p>
              <p class={styles.sign}>Preferred currency</p>
            </div>
            <div class={styles.rightContent}>
              <DropDownInput />
              <ValueInput />
              <DropDownInput />
            </div>
          </div>
        <button class={styles.button}>Exchange</button>
      </div>
    </div>
  )
}

export default RightBoard
