import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'
import { cn } from "@/lib/utils";
import React from 'react'

type LoginProps = {
  className?: string;
  searchParams?: { [key: string]: string | string[] | undefined };
  children?: React.ReactNode;
};

const Login = ({ 
  className,
  searchParams,
}: LoginProps) => {
  return (
      <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
    <div className={cn("flex flex-col gap-6", className)}>
      <Card>
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>
              Enter your credentials to login ?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                />
                <p className='text-sm text-muted-foreground text-end hover:underline cursor-pointer'>Forgot Password ?</p>
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                  Login
                </Button>
              </div>
            </div>
          </form>
                <p className="text-center text-muted-foreground text-sm my-5">or</p>
                <Button variant="outline" className="w-full">
                   Login with Google
                </Button>
        </CardContent>
      </Card>
    </div>
    </div>
    </div>
  )
}

export default Login