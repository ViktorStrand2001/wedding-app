import type { ReactNode } from 'react'

type MaxWidthWrapperProps = {
  children: ReactNode
}

export function MaxWidthWrapper({ children }: MaxWidthWrapperProps) {
  return (
    <div className="mx-auto w-full max-w-screen-2xl sm:px-6 md:px-10 lg:px-15">
      {children}
    </div>
  )
}
