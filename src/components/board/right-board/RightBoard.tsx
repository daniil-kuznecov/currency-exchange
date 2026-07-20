import styles from './RightBoard.module.css'

import DropDownInput from '../../drop-down-input/DropDownInput'
import ValueInput from '../../value-input/ValueInput'

function RightBoard() {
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
              <input className={styles.input} type="text" placeholder='Выпадашка'/>
              <input className={styles.input} type="number" placeholder='Инпут число'/>
              <input className={styles.input} type="text" placeholder='Выпадашка'/>
            </div>
          </div>
        <button className={styles.button}>Exchange</button>
      </div>
    </div>
  )
}

export default RightBoard
