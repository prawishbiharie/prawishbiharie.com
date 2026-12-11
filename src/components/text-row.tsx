import type { ReactNode } from 'react'

interface TextRowProps {
  label: string
  children: ReactNode
}

const TextRow = ({ label, children}: TextRowProps) => {
  return (
    <li className="pl-[3.4em] -indent-[3.4em]">
      <span className="mr-3 font-semibold">{label}</span>
      {children}
    </li>
  )
}


export default TextRow