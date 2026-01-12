"use client"
import * as React from "react";
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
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
import { useState, useEffect } from 'react';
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

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'User Management', href: '' },
  { title: 'Roles', href: '/roles' },
];

interface Roles {
  id: number;
  name: string;
  description: string;
}

interface Props {
  roles: Roles[];
  flash?: { success?: string; error?: string };
}

export default function Roles({ roles, flash }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [showToast, setShowToast] = useState(false);
  const [editingRole, setEditingRole] = useState<Roles | null>(null);

  // Table state
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [globalFilter, setGlobalFilter] = useState('');

  // Form state using Inertia
  const { data, setData, post, put, processing, reset, errors } = useForm({
    name: '',
    description: '',
  });

  // Columns
  const columns: ColumnDef<Roles>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Name <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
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
        const role = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleEdit(role)}>Edit</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleDelete(role.id)}>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  // Table instance
  const table = useReactTable({
    data: roles,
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
      return row.original.name.toLowerCase().includes(search) || row.original.description.toLowerCase().includes(search);
    },
  });

  // Toast effect
  useEffect(() => {
    if (flash?.success) { setToastMessage(flash.success); setToastType('success'); setShowToast(true); }
    else if (flash?.error) { setToastMessage(flash.error); setToastType('error'); setShowToast(true); }
  }, [flash]);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // Form submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingRole) {
      put(`/roles/${editingRole.id}`, {
        onSuccess: () => { setIsOpen(false); reset(); setEditingRole(null); setToastMessage("Role updated successfully"); setToastType("success"); setShowToast(true); },
        onError: () => { setToastMessage("Failed to update role"); setToastType("error"); setShowToast(true); },
      });
    } else {
      post('/roles', {
        onSuccess: () => { setIsOpen(false); reset(); setToastMessage("Role created successfully"); setToastType("success"); setShowToast(true); },
        onError: () => { setToastMessage("Failed to create role"); setToastType("error"); setShowToast(true); },
      });
    }
  };

  // Edit / Delete handlers
  const handleEdit = (role: Roles) => {
    setEditingRole(role);
    setData({ name: role.name, description: role.description });
    setIsOpen(true);
  };

  const handleDelete = (id: number) => {
    router.delete(`/roles/${id}`, {
      onSuccess: () => { router.reload(); setToastMessage("Role deleted successfully"); setToastType("success"); setShowToast(true); },
      onError: () => { setToastMessage("Failed to delete role"); setToastType("error"); setShowToast(true); },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Roles" />
      <div className="flex flex-col gap-4 p-4">
        {/* Toast */}
        {showToast && (
          <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg
            ${toastType === "success" ? "border border-green-200 bg-green-50 text-green-700" : "border border-rose-200 bg-rose-50 text-rose-700"} animate-in fade-in slide-in-from-top-5`}>
            {toastType === "success" ? <CheckCircle2 className="h-6 w-6 text-green-600" /> : <XCircle className="h-6 w-6 text-rose-600" />}
            <span className="font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Add Role and Search */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Roles</h1>
          <div className="flex gap-2">
            <Input
              placeholder="Search..."
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => { setEditingRole(null); reset(); setIsOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> New Role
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
                    <TableCell colSpan={columns.length} className="text-center h-24">No roles found.</TableCell>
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
          <div className="flex flex-col h-full p-4 gap-4 bg-white dark:bg-black">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editingRole ? "Edit Role" : "Create Role"}</h2>
              <Button variant="outline" onClick={() => setIsOpen(false)}>X</Button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Role Name</Label>
                <Input id="name" value={data.name} onChange={e => setData('name', e.target.value)} />
                {errors.name && <div className="text-red-500 text-xs">{errors.name}</div>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Role Description</Label>
                <Textarea className="h-32" id="description" value={data.description} onChange={e => setData('description', e.target.value)} />
                {errors.description && <div className="text-red-500 text-xs">{errors.description}</div>}
              </div>
              <div className="flex justify-end gap-2 mt-auto">
                <Button variant="outline" type="button" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={processing}>{editingRole ? "Update" : "Create"}</Button>
              </div>
            </form>
          </div>
        </Drawer>
      </div>
    </AppLayout>
  );
}
