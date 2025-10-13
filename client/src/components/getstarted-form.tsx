"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

export function GetStartedForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter()

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Get Started</CardTitle>
          <CardDescription>
              Ready to have popcorn only by building frontend ?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@bib.com"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button 
                type="submit" 
                className="w-full"
                onClick={(e) => {
                  e.preventDefault()
                  router.replace("/login")
                }}
                >
                  Login
                </Button>
              </div>
            </div>
          </form>
                <p className="text-center text-muted-foreground text-sm my-5">or</p>
                <Button 
                variant="outline" 
                className="w-full"
                >
                   Login with Google
                </Button>
        </CardContent>
      </Card>
    </div>
  )
}
