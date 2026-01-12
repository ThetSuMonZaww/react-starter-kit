import * as React from "react"

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, ...props }, ref) => (
    <table ref={ref} className={`w-full caption-bottom text-sm ${className}`} {...props} />
  )
)
Table.displayName = "Table"
