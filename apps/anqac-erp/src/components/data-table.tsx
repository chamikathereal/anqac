import * as React from "react"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  FlexRender,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type SortingState,
} from "@tanstack/react-table"
import { toast } from "sonner"
import {
  CircleCheckIcon,
  CircleXIcon,
  LoaderIcon,
  EllipsisVerticalIcon,
  Columns3Icon,
  ChevronDownIcon,
  ChevronsLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsRightIcon,
} from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type {
  InstituteRequest,
  RequestStatus,
} from "@/data/institute-requests"

type StatusTab = RequestStatus | "ALL"

const statusLabels: Record<RequestStatus, string> = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
}

const tabs: { value: StatusTab; label: string }[] = [
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
  { value: "ALL", label: "All" },
]

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

function formatDate(value: string) {
  return dateFormatter.format(new Date(value))
}

// Actions the table cells can trigger; provided by DataTable via context so
// the column definitions can stay static.
type RequestActions = {
  approve: (request: InstituteRequest) => void
  reject: (request: InstituteRequest) => void
}

const RequestActionsContext = React.createContext<RequestActions | null>(null)

function useRequestActions() {
  const actions = React.useContext(RequestActionsContext)
  if (!actions) {
    throw new Error("useRequestActions must be used inside DataTable")
  }
  return actions
}

function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <Badge variant="outline" className="px-1.5 text-muted-foreground">
      {status === "APPROVED" ? (
        <CircleCheckIcon className="fill-green-500 text-background dark:fill-green-400" />
      ) : status === "REJECTED" ? (
        <CircleXIcon className="fill-destructive text-background" />
      ) : (
        <LoaderIcon />
      )}
      {statusLabels[status]}
    </Badge>
  )
}

const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
})

const columnHelper = createColumnHelper<typeof features, InstituteRequest>()

const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("instituteName", {
    header: "Institute",
    cell: ({ row }) => <RequestViewer item={row.original} />,
    enableHiding: false,
  }),
  columnHelper.accessor("contactPerson", {
    header: "Contact Person",
  }),
  columnHelper.accessor("email", {
    header: "Email",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.email}</span>
    ),
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    cell: ({ row }) => (
      <span className="whitespace-nowrap tabular-nums">
        {row.original.phone}
      </span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  }),
  columnHelper.accessor("createdAt", {
    header: "Submitted",
    cell: ({ row }) => (
      <span className="whitespace-nowrap tabular-nums">
        {formatDate(row.original.createdAt)}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => <RowActions item={row.original} />,
  }),
])

function RowActions({ item }: { item: InstituteRequest }) {
  const { approve, reject } = useRequestActions()
  const isPending = item.status === "PENDING"
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className="flex size-8 text-muted-foreground data-open:bg-muted"
            size="icon"
          />
        }
      >
        <EllipsisVerticalIcon />
        <span className="sr-only">Open menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem disabled={!isPending} onClick={() => approve(item)}>
          Approve
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={!isPending}
          onClick={() => reject(item)}
        >
          Reject
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DataTable({
  data: initialData,
}: {
  data: InstituteRequest[]
}) {
  const [data, setData] = React.useState(() => initialData)
  const [statusTab, setStatusTab] = React.useState<StatusTab>("PENDING")
  const [rowSelection, setRowSelection] = React.useState({})
  // Phone is hidden by default to keep the table narrow; toggle via Columns.
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({ phone: false })
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })

  const counts = React.useMemo(() => {
    const result: Record<RequestStatus, number> = {
      PENDING: 0,
      APPROVED: 0,
      REJECTED: 0,
    }
    for (const request of data) result[request.status] += 1
    return result
  }, [data])

  const visibleData = React.useMemo(
    () =>
      statusTab === "ALL"
        ? data
        : data.filter((request) => request.status === statusTab),
    [data, statusTab]
  )

  const actions = React.useMemo<RequestActions>(
    () => ({
      // Spec 03: approving opens the pre-filled institute creation flow; the
      // request only becomes APPROVED once the institute is created.
      approve: (request) => {
        toast.info(`Institute creation for ${request.instituteName}`, {
          description:
            "The pre-filled institute creation flow is not built yet.",
        })
      },
      // Spec 03: rejecting sets status = REJECTED (reviewedAt/reviewedById
      // are set by the API once it is wired up).
      reject: (request) => {
        setData((current) =>
          current.map((r) =>
            r.id === request.id ? { ...r, status: "REJECTED" } : r
          )
        )
        toast.success(`Rejected ${request.instituteName}`)
      },
    }),
    []
  )

  const table = useTable({
    features,
    data: visibleData,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  })

  function changeTab(value: StatusTab) {
    setStatusTab(value)
    setRowSelection({})
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  return (
    <RequestActionsContext.Provider value={actions}>
      <Tabs
        value={statusTab}
        onValueChange={(value) => changeTab(value as StatusTab)}
        className="w-full flex-col justify-start gap-6"
      >
        <div className="flex flex-col gap-1 px-4 lg:px-6">
          <h2 className="text-base font-semibold">
            Institute Registration Requests
          </h2>
          <p className="text-sm text-muted-foreground">
            Recent requests from the "Become an Accredited Institute" form.
          </p>
        </div>
        <div className="flex items-center justify-between px-4 lg:px-6">
          <Label htmlFor="status-selector" className="sr-only">
            Status
          </Label>
          <Select
            value={statusTab}
            onValueChange={(value) => {
              if (value !== null) changeTab(value as StatusTab)
            }}
            items={tabs}
          >
            <SelectTrigger
              className="flex w-fit @4xl/main:hidden"
              size="sm"
              id="status-selector"
            >
              <SelectValue placeholder="Select a status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {tabs.map((tab) => (
                  <SelectItem key={tab.value} value={tab.value}>
                    {tab.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <TabsList className="hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:bg-muted-foreground/30 **:data-[slot=badge]:px-1 @4xl/main:flex">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
                {tab.value === "PENDING" && counts.PENDING > 0 && (
                  <Badge variant="secondary">{counts.PENDING}</Badge>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
              <Columns3Icon data-icon="inline-start" />
              Columns
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {table
                .getAllColumns()
                .filter(
                  (column) =>
                    typeof column.accessorFn !== "undefined" &&
                    column.getCanHide()
                )
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {typeof column.columnDef.header === "string"
                      ? column.columnDef.header
                      : column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader className="sticky top-0 z-10 bg-muted">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id} colSpan={header.colSpan}>
                        {header.isPlaceholder ? null : (
                          <FlexRender header={header} />
                        )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody className="**:data-[slot=table-cell]:first:w-8">
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          <FlexRender cell={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No registration requests.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between px-4">
            <div className="hidden flex-1 text-sm text-muted-foreground lg:flex">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
            <div className="flex w-full items-center gap-8 lg:w-fit">
              <div className="hidden items-center gap-2 lg:flex">
                <Label htmlFor="rows-per-page" className="text-sm font-medium">
                  Rows per page
                </Label>
                <Select
                  value={`${table.state.pagination.pageSize}`}
                  onValueChange={(value) => {
                    table.setPageSize(Number(value))
                  }}
                  items={[10, 20, 30, 40, 50].map((pageSize) => ({
                    label: `${pageSize}`,
                    value: `${pageSize}`,
                  }))}
                >
                  <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                    <SelectValue
                      placeholder={table.state.pagination.pageSize}
                    />
                  </SelectTrigger>
                  <SelectContent side="top">
                    <SelectGroup>
                      {[10, 20, 30, 40, 50].map((pageSize) => (
                        <SelectItem key={pageSize} value={`${pageSize}`}>
                          {pageSize}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex w-fit items-center justify-center text-sm font-medium">
                Page {table.state.pagination.pageIndex + 1} of{" "}
                {Math.max(table.getPageCount(), 1)}
              </div>
              <div className="ml-auto flex items-center gap-2 lg:ml-0">
                <Button
                  variant="outline"
                  className="hidden h-8 w-8 p-0 lg:flex"
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Go to first page</span>
                  <ChevronsLeftIcon />
                </Button>
                <Button
                  variant="outline"
                  className="size-8"
                  size="icon"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Go to previous page</span>
                  <ChevronLeftIcon />
                </Button>
                <Button
                  variant="outline"
                  className="size-8"
                  size="icon"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  <span className="sr-only">Go to next page</span>
                  <ChevronRightIcon />
                </Button>
                <Button
                  variant="outline"
                  className="hidden size-8 lg:flex"
                  size="icon"
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                >
                  <span className="sr-only">Go to last page</span>
                  <ChevronsRightIcon />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Tabs>
    </RequestActionsContext.Provider>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid gap-1">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  )
}

function RequestViewer({ item }: { item: InstituteRequest }) {
  const isMobile = useIsMobile()
  const { approve, reject } = useRequestActions()
  const isPending = item.status === "PENDING"
  return (
    <Drawer swipeDirection={isMobile ? "down" : "right"}>
      <DrawerTrigger
        render={
          <Button
            variant="link"
            className="w-fit px-0 text-left text-foreground"
          />
        }
      >
        {item.instituteName}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>{item.instituteName}</DrawerTitle>
          <DrawerDescription>
            Submitted {formatDate(item.createdAt)}
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
          <div>
            <StatusBadge status={item.status} />
          </div>
          <Separator />
          <DetailRow label="Contact Person" value={item.contactPerson} />
          <DetailRow label="Email" value={item.email} />
          <DetailRow label="Phone" value={item.phone} />
          <DetailRow label="Address" value={item.address ?? "—"} />
          <DetailRow label="Notes" value={item.notes ?? "—"} />
        </div>
        <DrawerFooter>
          {isPending && (
            <>
              <Button onClick={() => approve(item)}>Approve</Button>
              <Button variant="destructive" onClick={() => reject(item)}>
                Reject
              </Button>
            </>
          )}
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
