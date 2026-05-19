type Variant = 'completar' | 'deshacer' | 'eliminar'

const btnBase = 'rounded-md px-2.5 py-1 text-xs bg-transparent cursor-pointer border transition-colors'

const buttonClases: Record<Variant, string> = {
  completar: 'border-border text-gray-500 hover:border-success hover:text-success-text',
  deshacer:  'border-success text-success-text hover:border-success-hover hover:text-success-hover',
  eliminar:  'border-border text-gray-500 hover:border-danger-hover hover:text-danger-hover',
}

interface Props {
    children: string,
    onClick: () => void
    variant: Variant
}

function Button({ children, onClick, variant }: Props) {
  return (
    <button className={`${btnBase} ${buttonClases[variant]}`} onClick={onClick}>
        {children}
    </button>
  )
}

export default Button