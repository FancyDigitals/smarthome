interface ContainerProps {
  children: React.ReactNode
  className?: string
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={`relative z-10 mx-auto w-full max-w-[1440px] px-28 ${className}`}>
      {children}
    </div>
  )
}