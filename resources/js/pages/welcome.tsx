import InputError from '@/components/input-error'
import TextLink from '@/components/text-link'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import AuthLayout from '@/layouts/auth-layout'
import { request } from '@/routes/password'
import { Form, Head, useForm, usePage } from '@inertiajs/react'
import Particles from '@/components/ui/particles'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useEffect, useState } from 'react'
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select'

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

interface LoginProps {
  status?: string
  roles: Role[];
  branches: Branch[];
  departments: Department[];
  canResetPassword: boolean
  canRegister: boolean
}

export default function Login({ status, canResetPassword, roles, branches, departments }: LoginProps) {

  const { data, setData, post, processing, errors } = useForm({
    username: '',
    password: '',
    role_id: '',
    branch_id: '',
    department_id: '',
  })

  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([])

  // Filter departments when branch changes
  useEffect(() => {
    if (!data.branch_id) {
      setFilteredDepartments([])
      setData('department_id', '')
      return
    }

    fetch(`/departments/by-branch/${data.branch_id}`)
      .then((res) => res.json())
      .then((res) => {
        setFilteredDepartments(res)
        setData('department_id', '')
      })
  }, [data.branch_id])


  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    post('/login')
  }

  return (
    <AuthLayout title="Fixed Assets Management" description="">
      <div className="absolute top-2 right-4 z-20">
        <ThemeToggle />
      </div>

      <Head title="Log in" />

      <Card className="w-full max-w-sm mx-auto bg-background/80 backdrop-blur-sm relative z-10">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription />
        </CardHeader>

        <CardContent>
          <form onSubmit={submit} className="flex flex-col gap-6">
            {/* Username */}
            <div className="grid gap-2">
              <Label>Username</Label>
              <Input
                value={data.username}
                onChange={(e) => setData('username', e.target.value)}
                autoFocus
                required
              />
              <InputError message={errors.username} />
            </div>

            {/* Role Select */}
            <div className="grid gap-2">
              <Label>Role</Label>
              <Select
                value={data.role_id}
                onValueChange={(value) => setData('role_id', value)}
              >
                <SelectTrigger className='dark:text-white'>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent className="z-[9999]">
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={String(role.id)}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <InputError message={errors.role_id} />
            </div>

            {/* Branch Select */}
            <div className="grid gap-2">
              <Label>Branch</Label>
              <Select
                value={data.branch_id}
                onValueChange={(value) => setData('branch_id', value)}
              >
                <SelectTrigger className='dark:text-white'>
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent className="z-[9999]">
                  {branches.map((branch) => (
                    <SelectItem key={branch.id} value={String(branch.id)}>
                      {branch.branch_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <InputError message={errors.branch_id} />
            </div>

            {/* Department Select (Filtered by Branch) */}
            <div className="grid gap-2">
              <Label>Department</Label>

              <Select
                value={data.department_id}
                onValueChange={(value) => setData('department_id', value)}
                disabled={!data.branch_id}
              >
                <SelectTrigger className='dark:text-white'>
                  <SelectValue
                    placeholder={
                      data.branch_id
                        ? 'Select department'
                        : 'Select a branch first'
                    }
                  />
                </SelectTrigger>
                <SelectContent className="z-[9999]">
                  {filteredDepartments.map((dep) => (
                    <SelectItem key={dep.id} value={String(dep.id)}>
                      {dep.department_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <InputError message={errors.department_id} />
            </div>

            {/* Password */}
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label>Password</Label>

                {canResetPassword && (
                  <TextLink
                    href={request()}
                    className="ml-auto text-sm"
                  >
                    Forgot password?
                  </TextLink>
                )}
              </div>

              <Input
                type="password"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                required
              />
              <InputError message={errors.password} />
            </div>

            <Button type="submit" className="w-full" disabled={processing}>
              {processing && <Spinner />}
              Log in
            </Button>
          </form>
        </CardContent>

        {status && (
          <div className="mb-4 text-center text-sm font-medium text-green-600">
            {status}
          </div>
        )}
      </Card>

      <Particles
        className="absolute inset-0"
        quantity={100}
        ease={80}
        staticity={50}
        color="#3b82f6"
        size={1.2}
      />
    </AuthLayout>
  )
}
