"use client"
import * as React from "react";
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Button } from '@/components/ui/button';
import { Plus, CheckCircle2, XCircle, MoreHorizontal, ArrowUpDown, ChevronDown } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState
} from "@tanstack/react-table";
import Categories from "../categories";

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Asset Classification', href: '' },
  { title: 'Classes', href: '/classes' },
];

interface Group {
  id: number;
  name: string;
}

interface AssetClasses {
  id: number;
  name: string;
  code: string;
  group_id: number;
  group: Group | null;
  description: string;
}

interface Props {
  asset_classes: AssetClasses[];
  groups: Group[];
  flash?: { success?: string; error?: string };
}

export default function Groups({ asset_classes, groups, flash }: Props) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState('');
  const [toastType, setToastType] = React.useState<'success' | 'error'>('success');
  const [showToast, setShowToast] = React.useState(false);
  const [editingClass, seteditingClass] = React.useState<AssetClasses | null>(null);

  // Table state
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(10);
  const [globalFilter, setGlobalFilter] = React.useState('');

  // Form state using Inertia
  const { data, setData, post, put, processing, reset, errors } = useForm({
    name: '',
    code: '',
    group_id: 0 ,
    description: '',
  });

  // Table columns
  const columns: ColumnDef<AssetClasses>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Class Name <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
    },
    {
      accessorKey: "code",
      header: "Class Code",
      cell: ({ row }) => <div>{row.getValue("code")}</div>,
    },
    {
      accessorKey: "group_id",
      id: "group",
        header: "group",
        cell: ({ row }) => (
            <div>{row.original.group?.name ?? "-"}</div>),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => <div>{row.getValue("description")}</div>,
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const asset_class = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleEdit(asset_class)}>Edit</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleDelete(asset_class.id)}>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  // Table instance
  const table = useReactTable({
    data: asset_classes,
    columns,
    state: { sorting, columnFilters, columnVisibility, rowSelection, globalFilter, pagination: { pageIndex, pageSize } },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: (row, columnId, filterValue) => {
      const search = filterValue.toLowerCase();
      return row.original.name.toLowerCase().includes(search)
        || row.original.code.toLowerCase().includes(search)
        || row.original.group_id.toString().includes(search)
        || row.original.description.toLowerCase().includes(search);
    },
  });

  // Toast effect
  React.useEffect(() => {
    if (flash?.success) { setToastMessage(flash.success); setToastType('success'); setShowToast(true); }
    else if (flash?.error) { setToastMessage(flash.error); setToastType('error'); setShowToast(true); }
  }, [flash]);

  React.useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // Form submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingClass) {
      put(`/classes/${editingClass.id}`, {
        onSuccess: () => {
          setIsOpen(false);
          reset();
          seteditingClass(null);
          setToastMessage("Class updated successfully");
          setToastType("success");
          setShowToast(true);
        },
        onError: () => {
          setToastMessage("Failed to update class");
          setToastType("error");
          setShowToast(true);
        },
      });
    } else {
      post('/classes', {
        onSuccess: () => {
          setIsOpen(false);
          reset();
          setToastMessage("Class created successfully");
          setToastType("success");
          setShowToast(true);
        },
        onError: () => {
          setToastMessage("Failed to create class");
          setToastType("error");
          setShowToast(true);
        },
      });
    }
  };

  // Edit / Delete handlers
  const handleEdit = (asset_class: AssetClasses) => {
    seteditingClass(asset_class);
    setData({ 
      name: asset_class.name, 
      code: asset_class.code, 
      group_id: asset_class.group_id, 
      description: asset_class.description 
    });
    setIsOpen(true);
  };

  const handleDelete = (id: number) => {
    router.delete(`/classes/${id}`, {
      onSuccess: () => { router.reload(); setToastMessage("Class deleted successfully"); setToastType("success"); setShowToast(true); },
      onError: () => { setToastMessage("Failed to delete class"); setToastType("error"); setShowToast(true); },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="groups" />
      <div className="flex flex-col gap-4 p-4">
        {/* Toast */}
        {showToast && (
          <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg
            ${toastType === "success" ? "border border-green-200 bg-green-50 text-green-700" : "border border-rose-200 bg-rose-50 text-rose-700"} animate-in fade-in slide-in-from-top-5`}>
            {toastType === "success" ? <CheckCircle2 className="h-6 w-6 text-green-600" /> : <XCircle className="h-6 w-6 text-rose-600" />}
            <span className="font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Add Group and Search */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Classes</h1>
          <div className="flex gap-2">
            <Input
              placeholder="Search..."
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => { seteditingClass(null); reset(); setIsOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> New Class
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 p-4 rounded-md shadow bg-white border border-gray-200 dark:bg-black dark:border-gray-700">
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

          <div className="overflow-hidden rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map(headerGroup => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <TableHead className="dark:text-white" key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length ? table.getRowModel().rows.map(row => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map(cell => <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="text-center h-24">No groups found.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between mt-4 items-center">
            <div>Page {pageIndex + 1} of {table.getPageCount()}</div>
            <div className="flex gap-2">
              <Button onClick={() => setPageIndex(prev => Math.max(prev - 1, 0))} disabled={pageIndex === 0}>Previous</Button>
              <Button onClick={() => setPageIndex(prev => Math.min(prev + 1, table.getPageCount() - 1))} disabled={pageIndex >= table.getPageCount() - 1}>Next</Button>
            </div>
          </div>
        </div>

        {/* Drawer */}
        <Drawer open={isOpen} onClose={() => setIsOpen(false)} direction="right" size={400}>
          <div className="flex flex-col h-full p-4 gap-4 overflow-auto bg-white dark:bg-black">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editingClass ? "Edit Group" : "Create Group"}</h2>
              <Button variant="outline" onClick={() => setIsOpen(false)}>X</Button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Class Name</Label>
                <Input id="name" value={data.name} onChange={e => setData('name', e.target.value)} />
                {errors?.name && <div className="text-red-500 text-xs">{errors.name}</div>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="code">Class Code</Label>
                <Input id="code" value={data.code} onChange={e => setData('code', e.target.value)} />
                {errors?.code && <div className="text-red-500 text-xs">{errors.code}</div>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="group_id">Group</Label>
                <Select
                    value={String(data.group_id)}
                    onValueChange={(value) => setData('group_id', Number(value))}
                    >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select branch" />
                    </SelectTrigger>

                    <SelectContent
                        position="popper"
                        className="z-[9999]"
                    >
                        {groups.map((group) => (
                        <SelectItem key={group.id} value={String(group.id)}>
                            {group.name}
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {errors?.group_id && <div className="text-red-500 text-xs">{errors.group_id}</div>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea className="h-24" id="description" value={data.description} onChange={e => setData('description', e.target.value)} />
                {errors?.description && <div className="text-red-500 text-xs">{errors.description}</div>}
              </div>

              <div className="flex justify-end gap-2 mt-auto">
                <Button variant="outline" type="button" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={processing}>{editingClass ? "Update" : "Create"}</Button>
              </div>
            </form>
          </div>
        </Drawer>
      </div>
    </AppLayout>
  );
}
