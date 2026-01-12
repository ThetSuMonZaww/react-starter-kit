import * as React from "react"

interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      className={`hover:bg-muted/50 data-[state=selected]:bg-muted ${className}`}
      {...props}
    />
  )
)
TableRow.displayName = "TableRow"
