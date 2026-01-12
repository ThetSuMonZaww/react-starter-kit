import * as React from "react"

interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ className, ...props }, ref) => (
    <thead ref={ref} className={`bg-muted text-muted-foreground ${className}`} {...props} />
  )
)
TableHeader.displayName = "TableHeader"
