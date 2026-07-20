import styles from '../value-input/ValueInput.module.css'

interface ValueInputProps {
  value: number | undefined
  onChange: (value: number) => void
}

function ValueInput({ value, onChange }: ValueInputProps) {
  return(
    <input 
      type="text"
      className={styles.input}
      placeholder="0"
      value={value || ''}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  )
}

export default ValueInput
