import styles from '../value-input/ValueInput.module.css'

function ValueInput() {
  return(
    <input 
      type="number" 
      placeholder="0" 
      class={styles.input}
    />
  )
}

export default ValueInput
