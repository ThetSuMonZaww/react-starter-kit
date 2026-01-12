"use client";

import * as React from "react";
import AppLayout from '@/layouts/app-layout';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { DatePickerField } from "@/components/DatePickerField";
import { CalendarIcon } from "lucide-react";
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { BreadcrumbItem } from '@/types';
import { useEffect, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { toast } from "react-hot-toast"; // Add toast import

interface Category { id: number; name: string; depreciation_rate: number; }
interface Group { id: number; name: string; category_id: number; }
interface AssetClass { id: number; name: string; group_id: number; }
interface Branch { id: number; branch_name: string; }
interface Department { id: number; department_name: string; branch_id: number; }
interface DepreciationRow {
  year: number;
  depreciation: number;
  accumulated: number;
  book_value: number;
}


interface FlashMessage {
  success?: { message: string; asset_code: string } | string;
  error?: string;
}

interface Props {
  categories: Category[];
  groups: Group[];
  asset_classes: AssetClass[];
  branches: Branch[];
  departments: Department[];
}

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Asset Management', href: '' },
  { title: 'Asset Registers', href: '/registers' },
  { title: 'Create Asset Register', href: '' },
];

function FormGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-4 bg-white dark:bg-black">
      <h3 className="text-lg font-semibold text-gray-800 tracking-wide dark:text-white">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {children}
      </div>
    </div>
  );
}

export default function CreateAssetRegister({ categories, groups, asset_classes, branches, departments }: Props) {
  const { flash } = usePage<{ flash?: FlashMessage }>().props;
  const [toastMessage, setToastMessage] = React.useState('');
  const [toastType, setToastType] = React.useState<'success' | 'error'>('success');
  const [showToast, setShowToast] = React.useState(false);
  const [filteredGroups, setFilteredGroups] = useState<Group[]>([]);
  const [filteredClasses, setFilteredClasses] = useState<AssetClass[]>([]);
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);
  const [schedule, setSchedule] = useState<DepreciationRow[]>([]);

  const { data, setData, post, processing, errors } = useForm({
    asset_code: '',
    name: '',
    acquisition_date: '',
    purchase_date: '',
    quantity: 1,
    unit_cost: 0,
    total_cost: 0,
    depreciation_rate: 0,
    useful_life: 0,
    category_id: null as number | null,
    group_id: null as number | null,
    asset_class_id: null as number | null,
    branch_id: null as number | null,
    department_id: null as number | null,
    condition: 'active',
    remark: '',
  });

  // Auto calculate total cost
  useEffect(() => {
    const total = (Number(data.quantity) || 0) * (Number(data.unit_cost) || 0);
    setData('total_cost', parseFloat(total.toFixed(2)));
  }, [data.quantity, data.unit_cost]);

  useEffect(() => {
  const rate = Number(data.depreciation_rate);

  if (!rate || rate <= 0) {
    setData('useful_life', 0);
    return;
  }

  const usefulLife = 100 / rate;
  setData('useful_life', Number(usefulLife.toFixed(2)));

}, [data.total_cost, data.depreciation_rate]);

  // Filter Groups & Depreciation Rate when Category changes
  useEffect(() => {
    if (data.category_id == null) {
      setFilteredGroups([]);
      setFilteredClasses([]);
      setData('group_id', null);
      setData('asset_class_id', null);
      setData('depreciation_rate', 0);
      return;
    }

    const newGroups = groups.filter(g => g.category_id === data.category_id);
    setFilteredGroups(newGroups);
    setFilteredClasses([]);
    setData('group_id', null);
    setData('asset_class_id', null);

    const selectedCategory = categories.find(c => c.id === data.category_id);
    setData('depreciation_rate', selectedCategory?.depreciation_rate ?? 0);
  }, [data.category_id, categories, groups]);

  // Filter Classes when Group changes
  useEffect(() => {
    if (data.group_id == null) {
      setFilteredClasses([]);
      setData('asset_class_id', null);
      return;
    }

    const newClasses = asset_classes.filter(c => c.group_id === data.group_id);
    setFilteredClasses(newClasses);
    setData('asset_class_id', null);
  }, [data.group_id, asset_classes]);

  // Filter Departments when Branch changes
  useEffect(() => {
    if (data.branch_id == null) {
      setFilteredDepartments([]);
      setData('department_id', null);
      return;
    }

    const newDepartments = departments.filter(d => d.branch_id === data.branch_id);
      setFilteredDepartments(newDepartments);
      setData('department_id', null);
    }, [data.branch_id, departments]);

    // Calculate Depreciation Schedule when Total Cost or Useful Life changes
    useEffect(() => {
    const cost = Number(data.total_cost);
    const life = Number(data.useful_life);

    if (!cost || !life || life <= 0) {
      setSchedule([]);
      return;
    }

    const annual = cost / life;
    let accumulated = 0;

    const rows: DepreciationRow[] = [];

    for (let year = 1; year <= life; year++) {
      accumulated += annual;
      rows.push({
        year,
        depreciation: Number(annual.toFixed(2)),
        accumulated: Number(accumulated.toFixed(2)),
        book_value: Number((cost - accumulated).toFixed(2)),
      });
    }

    setSchedule(rows);

  }, [data.total_cost, data.useful_life]);


    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    post('/registers', {
      onSuccess: () => {
        setToastMessage(`Asset ${data.asset_code} created successfully`);
        setToastType('success');
        setShowToast(true);

      // Redirect after 10 seconds
      setTimeout(() => {
        router.get('/registers');
      }, 1000); // 10000ms = 10 seconds
    },
    onError: () => {
      setToastMessage('Failed to create asset');
      setToastType('error');
      setShowToast(true);
    },
  });
};

// Auto-hide toast after 10 seconds
React.useEffect(() => {
  if (!showToast) return;

  const timer = setTimeout(() => {
    setShowToast(false);
  }, 1000); // 10000ms = 10 seconds

  return () => clearTimeout(timer);
}, [showToast]);

  const renderItems = <T extends { id: number }>(list: T[], labelKey: string) => {
    if (!list || list.length === 0) return null;
    return list.map(item => (
      <SelectItem key={item.id} value={String(item.id)} className="py-2">
        {(item as any)[labelKey] as string}
      </SelectItem>
    ));
  };

  const selectValue = (val: number | null) => val != null ? String(val) : '';

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Create Asset Register" />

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

      <div className="w-full mx-auto p-6">
        <Card className="p-6">
          <CardHeader>
            <h2 className="text-xl font-bold">Create Asset Register</h2>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">

              {/* Asset Info */}
              <FormGroup title="Asset Info">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <Label>Name</Label>
                  <Input className="h-12" value={data.name} onChange={e => setData('name', e.target.value)} />
                  {errors.name && <div className="text-red-500 text-xs">{errors.name}</div>}
                </div>

                {/* Purchase Date */}
                <DatePickerField
                  label="Purchase Date"
                  value={data.purchase_date}
                  onChange={(date) => setData("purchase_date", date)}
                  error={errors.purchase_date}
                />

                {/* Acquisition Date */}
                <DatePickerField
                  label="Acquisition Date"
                  value={data.acquisition_date}
                  onChange={(date) => setData("acquisition_date", date)}
                  error={errors.acquisition_date}
                />

                {/* Condition */}
                <div className="flex flex-col gap-1.5">
                  <Label>Condition</Label>
                  <Select
                    value={data.condition}
                    onValueChange={val => setData('condition', val as any)}
                  >
                    <SelectTrigger className="h-12 dark:text-white">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="disposed">Disposed</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.condition && <div className="text-red-500 text-xs">{errors.condition}</div>}
                </div>
              </FormGroup>

              {/* Classification */}
              <FormGroup title="Classification">
                {/* Category */}
                <div className="flex flex-col gap-1.5">
                  <Label>Category</Label>
                  <Select
                    value={selectValue(data.category_id)}
                    onValueChange={val => setData('category_id', Number(val))}
                  >
                    <SelectTrigger className="h-12 dark:text-white">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {renderItems(categories, 'name')}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.category_id && <div className="text-red-500 text-xs">{errors.category_id}</div>}
                </div>

                {/* Group */}
                <div className="flex flex-col gap-1.5">
                  <Label>Group</Label>
                  <Select
                    value={selectValue(data.group_id)}
                    onValueChange={val => setData('group_id', Number(val))}
                    disabled={!filteredGroups.length}
                  >
                    <SelectTrigger className="h-12 dark:text-white">
                      <SelectValue placeholder={filteredGroups.length ? "Select group" : "Select category first"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {renderItems(filteredGroups, 'name')}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.group_id && <div className="text-red-500 text-xs">{errors.group_id}</div>}
                </div>

                {/* Asset Class */}
                <div className="flex flex-col gap-1.5">
                  <Label>Asset Class</Label>
                  <Select
                    value={selectValue(data.asset_class_id)}
                    onValueChange={val => setData('asset_class_id', Number(val))}
                    disabled={!filteredClasses.length}
                  >
                    <SelectTrigger className="h-12 dark:text-white">
                      <SelectValue placeholder={filteredClasses.length ? "Select class" : "Select group first"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {renderItems(filteredClasses, 'name')}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.asset_class_id && <div className="text-red-500 text-xs">{errors.asset_class_id}</div>}
                </div>

                <div /> {/* empty cell for layout */}
              </FormGroup>

              {/* Cost & Depreciation */}
              <FormGroup title="Cost & Depreciation">
                <div className="flex flex-col gap-1.5">
                  <Label>Quantity</Label>
                  <Input type="text" min={1} className="h-12" value={data.quantity} onChange={e => setData('quantity', Number(e.target.value))} />
                  {errors.quantity && <div className="text-red-500 text-xs">{errors.quantity}</div>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Unit Cost</Label>
                  <Input type="text" className="h-12" value={data.unit_cost} onChange={e => setData('unit_cost', Number(e.target.value))} />
                  {errors.unit_cost && <div className="text-red-500 text-xs">{errors.unit_cost}</div>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Total Cost</Label>
                  <Input type="text" className="h-12 bg-gray-100 dark:bg-gray-800" value={data.total_cost} readOnly />
                  {errors.total_cost && <div className="text-red-500 text-xs">{errors.total_cost}</div>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Depreciation Rate (%)</Label>
                  <Input type="text" className="h-12" value={data.depreciation_rate} onChange={e => setData('depreciation_rate', Number(e.target.value))} />
                  {errors.depreciation_rate && <div className="text-red-500 text-xs">{errors.depreciation_rate}</div>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Useful Life (years)</Label>
                  <Input type="text" className="h-12 bg-gray-100 dark:bg-gray-800" value={data.useful_life} readOnly />
                  {errors.useful_life && <div className="text-red-500 text-xs">{errors.useful_life}</div>}
                </div>

                <div className="md:col-span-2 lg:col-span-4">
                  <Label>Remark</Label>
                  <Textarea className="h-24" value={data.remark} onChange={e => setData('remark', e.target.value)} />
                  {errors.remark && <div className="text-red-500 text-xs">{errors.remark}</div>}
                </div>
              </FormGroup>

              {/* Location */}
              <FormGroup title="Location">
                <div className="flex flex-col gap-1.5">
                  <Label>Branch</Label>
                  <Select
                    value={selectValue(data.branch_id)}
                    onValueChange={val => setData('branch_id', Number(val))}
                  >
                    <SelectTrigger className="h-12 dark:text-white">
                      <SelectValue placeholder="Select branch" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {renderItems(branches, 'branch_name')}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.branch_id && <div className="text-red-500 text-xs">{errors.branch_id}</div>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Department</Label>
                  <Select
                    value={selectValue(data.department_id)}
                    onValueChange={val => setData('department_id', Number(val))}
                    disabled={!filteredDepartments.length}
                  >
                    <SelectTrigger className="h-12 dark:text-white">
                      <SelectValue placeholder={filteredDepartments.length ? "Select department" : "Select branch first"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {renderItems(filteredDepartments, 'department_name')}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.department_id && <div className="text-red-500 text-xs">{errors.department_id}</div>}
                </div>
              </FormGroup>

              {schedule.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">Depreciation Schedule</h3>

                <div className="overflow-x-auto border rounded-xl">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                      <tr>
                        <th className="p-3 text-left">Year</th>
                        <th className="p-3 text-right">Depreciation</th>
                        <th className="p-3 text-right">Accumulated</th>
                        <th className="p-3 text-right">Book Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {schedule.map(row => (
                        <tr key={row.year} className="border-t">
                          <td className="p-3">{row.year}</td>
                          <td className="p-3 text-right">{row.depreciation.toLocaleString()}</td>
                          <td className="p-3 text-right">{row.accumulated.toLocaleString()}</td>
                          <td className="p-3 text-right">{row.book_value.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            </CardContent>

            <CardFooter className="flex justify-start gap-4 pt-4">
              <Button className="w-36 h-12" variant="outline" type="button" onClick={() => router.get('/registers')}>
                Cancel
              </Button>
              <Button className="w-36 h-12" type="submit" disabled={processing}>
                Save Asset
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </AppLayout>
  );
}
