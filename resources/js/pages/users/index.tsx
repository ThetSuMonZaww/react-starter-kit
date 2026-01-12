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

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
  { title: 'Users', href: '/users' },
];

interface Branch {
  id: number;
  branch_name: string;
}

interface Role {
  id: number;
  name: string;
}

interface Department {
  id: number;
  department_name: string;
  branch_id: number;
}

interface Users {
  id: number;
  fullname: string;
  username: string;
  role_id: number;
  role: Role | null;
  branch_id: number;
  branch: Branch | null;
  department_id: number;
  department: Department | null;
}

interface Props {
  users: Users[];
  roles: Role[];
  branches: Branch[];
  departments: Department[];
  flash?: { success?: string; error?: string };
}


export default function Users({ users, roles, branches, departments, flash }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [showToast, setShowToast] = useState(false);
  const [editingUser, seteditingUser] = useState<Users | null>(null);
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>(departments);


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
    fullname: '',
    username: '',
    role_id: 1,
    branch_id: 1,
    department_id: 1,
  });

  useEffect(() => {
  if (!data.branch_id) {
    setFilteredDepartments([]);
    return;
  }

  fetch(`/departments/by-branch/${data.branch_id}`)
    .then(res => res.json())
    .then(data => {
      setFilteredDepartments(data);

      // Reset department if it doesn't belong to selected branch
      setData("department_id", data.length ? data[0].id : "");
    });
}, [data.branch_id]);


  // Columns
  const columns: ColumnDef<Users>[] = [
    {
      accessorKey: "fullname",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          User Full Name <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("fullname")}</div>,
    },
    {
      accessorKey: "username",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Username <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("username")}</div>,
    },
    {
      accessorKey: "role_id",
      id: "role",
        header: "Role Name",
        cell: ({ row }) => (
            <div>{row.original.role?.name ?? "-"}</div>),
    },
    {
      accessorKey: "branch_id",
      id: "branch",
        header: "Branch Name",
        cell: ({ row }) => (
            <div>{row.original.branch?.branch_name ?? "-"}</div>),
    },
    {
      accessorKey: "department_id",
      id: "department",
        header: "Department Name",
        cell: ({ row }) => (
            <div>{row.original.department?.department_name ?? "-"}</div>),
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const User = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleEdit(User)}>Edit</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleDelete(User.id)}>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  // Table instance
  const table = useReactTable({
    data: users,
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
      return row.original.fullname.toLowerCase().includes(search) || row.original.username.toLowerCase().includes(search);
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
    if (editingUser) {
      put(`/users/${editingUser.id}`, {
        onSuccess: () => { setIsOpen(false); reset(); seteditingUser(null); setToastMessage("User updated successfully"); setToastType("success"); setShowToast(true); },
        onError: () => { setToastMessage("Failed to update user"); setToastType("error"); setShowToast(true); },
      });
    } else {
      post('/users', {
        onSuccess: () => { setIsOpen(false); reset(); setToastMessage("User created successfully"); setToastType("success"); setShowToast(true); },
        onError: () => { setToastMessage("Failed to create user"); setToastType("error"); setShowToast(true); },
      });
    }
  };

  // Edit / Delete handlers
  const handleEdit = (user: Users) => {
    seteditingUser(user);
    setData({ fullname: user.fullname, username: user.username, role_id: Number(user.role_id), branch_id: Number(user.branch_id), department_id: Number(user.department_id) });
    setIsOpen(true);
  };

  const handleDelete = (id: number) => {
    router.delete(`/users/${id}`, {
      onSuccess: () => { router.reload(); setToastMessage("User deleted successfully"); setToastType("success"); setShowToast(true); },
      onError: () => { setToastMessage("Failed to delete user"); setToastType("error"); setShowToast(true); },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Users" />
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
          <h1 className="text-xl font-bold">Users</h1>
          <div className="flex gap-2">
            <Input
              placeholder="Search..."
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => { seteditingUser(null); reset(); setIsOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> New Users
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
                      <TableHead  className="dark:text-white" key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>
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
                    <TableCell colSpan={columns.length} className="text-center h-24">No users found.</TableCell>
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
              <h2 className="text-xl font-bold">{editingUser ? "Edit User" : "Create User"}</h2>
              <Button variant="outline" onClick={() => setIsOpen(false)}>X</Button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" value={data.fullname} onChange={e => setData('fullname', e.target.value)} />
                {errors.fullname && <div className="text-red-500 text-xs">{errors.fullname}</div>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" value={data.username} onChange={e => setData('username', e.target.value)} />
                {errors.username && <div className="text-red-500 text-xs">{errors.username}</div>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="role_id">Role</Label>
                <Select
                    value={String(data.role_id)}
                    onValueChange={(value) => setData('role_id', Number(value))}
                    >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select role" />
                    </SelectTrigger>

                    <SelectContent
                        position="popper"
                        className="z-[9999]"
                    >
                        {roles.map((role) => (
                        <SelectItem key={role.id} value={String(role.id)}>
                            {role.name}
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {errors.role_id && <div className="text-red-500 text-xs">{errors.role_id}</div>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch_id">Branch Name</Label>
                <Select
                  value={String(data.branch_id)}
                  onValueChange={(value) => setData('branch_id', Number(value))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select branch" />
                  </SelectTrigger>

                  <SelectContent position="popper" className="z-[9999]">
                    {branches.map((branch) => (
                      <SelectItem key={branch.id} value={String(branch.id)}>
                        {branch.branch_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.branch_id && <div className="text-red-500 text-xs">{errors.branch_id}</div>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="department_id">Department Name</Label>
                <Select
                  value={String(data.department_id)}
                  onValueChange={(value) => setData('department_id', Number(value))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>

                  <SelectContent position="popper" className="z-[9999]">
                    {filteredDepartments.map((department) => (
                      <SelectItem key={department.id} value={String(department.id)}>
                        {department.department_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.department_id && <div className="text-red-500 text-xs">{errors.department_id}</div>}
              </div>
              <div className="flex justify-end gap-2 mt-auto">
                <Button variant="outline" type="button" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={processing}>{editingUser ? "Update" : "Create"}</Button>
              </div>
            </form>
          </div>
        </Drawer>
      </div>
    </AppLayout>
  );
}
