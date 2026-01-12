"use client"
import * as React from "react";
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Plus, MoreHorizontal, XCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import { ColumnDef, ColumnFiltersState, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, SortingState, useReactTable, VisibilityState } from "@tanstack/react-table";
import { useState, useEffect } from "react";

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Asset Management', href: '' },
  { title: 'Asset Registers', href: '/registers' },
];

interface Category { id: number; name: string; }
interface Group { id: number; name: string; }
interface AssetClass { id: number; name: string; }
interface Branch { id: number; branch_name: string; }
interface Department { id: number; department_name: string; }

export interface AssetRegisters {
  id: number;
  category_id: number;
  category: Category | null;
  group_id: number;
  group: Group | null;
  asset_class_id: number;
  asset_class: AssetClass | null;
  identity_code: string;
  asset_code: string;
  name: string;
  acquisition_date: string;
  purchase_date: string;
  quantity: number;
  unit_cost: number;
  total_cost: number;
  depreciation_rate: number;
  useful_life: number;
  branch_id: number;
  branch: Branch | null;
  department_id: number;
  department: Department | null;
  condition: string;
  remark: string;
}

interface Props {
  asset_registers: AssetRegisters[];
  categories: Category[];
  groups: Group[];
  asset_classses: AssetClass[];
  branches: Branch[];
  departments: Department[];
}

// Updated flash interface to match controller (Option 1)
interface FlashMessage {
  success?: { message: string; asset_code: string } | string;
  error?: string;
}

export default function AssetRegisters({ asset_registers, categories, groups, asset_classses, branches, departments }: Props) {
  // Table & state
  const [assetRegistersState, setAssetRegisters] = useState(asset_registers);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [globalFilter, setGlobalFilter] = useState('');

  // Toast state
  const { flash } = usePage<{ flash?: FlashMessage }>().props;
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [showToast, setShowToast] = useState(false);

  // Show toast when flash exists
  useEffect(() => {
    if (!flash) return;

    if (flash.success) {
      let message = '';
      if (typeof flash.success === 'string') {
        message = flash.success;
      } else if ('message' in flash.success && 'asset_code' in flash.success) {
        message = `${flash.success.message} (Asset Code: ${flash.success.asset_code})`;
      }
      setToastMessage(message);
      setToastType('success');
      setShowToast(true);
    } else if (flash.error) {
      setToastMessage(flash.error);
      setToastType('error');
      setShowToast(true);
    }
  }, [flash]);

  // Auto hide toast
  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 3000);
    return () => clearTimeout(timer);
  }, [showToast]);

  // Table columns
  const columns: ColumnDef<AssetRegisters>[] = [
    { accessorKey: "asset_code", header: "Asset Code", cell: ({ row }) => row.original.asset_code },
    { accessorKey: "name", header: "Name", cell: ({ row }) => row.original.name },
    { accessorKey: "acquisition_date", header: "Acquisition Date", cell: ({ row }) => row.original.acquisition_date },
    { accessorKey: "purchase_date", header: "Purchase Date", cell: ({ row }) => row.original.purchase_date },
    { accessorKey: "category_id", id: "category", header: "Category", cell: ({ row }) => row.original.category?.name ?? "-" },
    { accessorKey: "group_id", id: "group", header: "Group", cell: ({ row }) => row.original.group?.name ?? "-" },
    { accessorKey: "asset_class_id", id: "class", header: "Class", cell: ({ row }) => row.original.asset_class?.name ?? "-" },
    { accessorKey: "quantity", header: "Quantity", cell: ({ row }) => row.original.quantity },
    { accessorKey: "unit_cost", header: "Unit Cost", cell: ({ row }) => row.original.unit_cost },
    { accessorKey: "total_cost", header: "Total Cost", cell: ({ row }) => row.original.total_cost },
    { accessorKey: "depreciation_rate", header: "Depreciation Rate", cell: ({ row }) => row.original.depreciation_rate },
    { accessorKey: "useful_life", header: "Useful Life", cell: ({ row }) => row.original.useful_life },
    { accessorKey: "branch_id", id: "branch", header: "Branch", cell: ({ row }) => row.original.branch?.branch_name ?? "-" },
    { accessorKey: "department_id", id: "department", header: "Department", cell: ({ row }) => row.original.department?.department_name ?? "-" },
    { accessorKey: "condition", header: "Condition", cell: ({ row }) => row.original.condition },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const asset = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => router.get(`/registers/${asset.id}/edit`)}>
                <span className="block w-full hover:bg-primary hover:text-white px-2 py-1 rounded">
                  Edit
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleDelete(asset.id)}>
                <span className="block w-full hover:bg-primary hover:text-white px-2 py-1 rounded">
                  Delete
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.get(`/registers/${asset.id}/detail`)}>
                <span className="block w-full hover:bg-primary hover:text-white px-2 py-1 rounded">
                  Asset Detail
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      }
    }
  ];

  const table = useReactTable({
    data: assetRegistersState,
    columns,
    state: { sorting, columnFilters, columnVisibility, globalFilter, pagination: { pageIndex, pageSize } },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // Delete
  const handleDelete = (id: number) => {
    if (!confirm("Are you sure you want to delete this asset register?")) return;

    router.delete(`/registers/${id}`, {
      onSuccess: () => {
        setAssetRegisters(prev => prev.filter(r => r.id !== id));
        setToastMessage("Asset Register deleted successfully");
        setToastType("success");
        setShowToast(true);
      },
      onError: () => {
        setToastMessage("Failed to delete asset register");
        setToastType("error");
        setShowToast(true);
      }
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Asset Registers" />
      <div className="p-4 flex flex-col gap-4">

        {/* Toast */}
        {showToast && (
          <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg
            ${toastType === "success" ? "border border-green-200 bg-green-50 text-green-700" : "border border-rose-200 bg-rose-50 text-rose-700"} animate-in fade-in slide-in-from-top-5`}>
            {toastType === "success"
              ? <CheckCircle2 className="h-6 w-6 text-green-600" />
              : <XCircle className="h-6 w-6 text-rose-600" />}
            <span className="font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Asset Registers</h1>
          <div className="flex gap-2">
            <Input placeholder="Search..." value={globalFilter} onChange={e => setGlobalFilter(e.target.value)} className="w-64" />
            <Button onClick={() => router.get('/registers/create')}><Plus className="h-4 w-4 mr-2" /> New Asset</Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-md border bg-white dark:bg-black p-4">
          <div className="flex justify-between mb-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Columns <ChevronDown /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {table.getAllColumns().filter(col => col.getCanHide()).map(col => (
                  <DropdownMenuCheckboxItem key={col.id} checked={col.getIsVisible()} onCheckedChange={val => col.toggleVisibility(!!val)}>
                    {col.id}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <div>
              <span className="mr-2">Rows per page:</span>
              <select value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPageIndex(0); }} className="border px-2 py-1 rounded dark:bg-black dark:border-gray-700">
                {[5, 10, 20, 50].map(size => <option key={size} value={size}>{size}</option>)}
              </select>
            </div>
          </div>
          <div className="overflow-x-auto max-h-[500px] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-thumb-rounded hover:scrollbar-thumb-gray-500 scrollbar-track-gray-100">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map(headerGroup => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <TableHead className="dark:text-white" key={header.id}>
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length > 0 ? (
                  table.getRowModel().rows.map(row => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map(cell => (
                        <TableCell key={cell.id} className={cell.column.id === 'asset_code' || cell.column.id === 'purchase_date' || cell.column.id === 'aquisition_date' ? 'whitespace-nowrap' : ''}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="text-center py-4">
                      No asset registers found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
