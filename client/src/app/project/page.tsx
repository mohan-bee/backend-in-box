"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"


import { axiosInstance } from "@/lib/axiosInstance"
import { useState } from "react"

const FormSchema = z.object({
  title: z.string().min(2, {
    message: "Project title must be at least 2 characters.",
  }),
})

export default function CreateProjectPage() {

    const [loading, setLoading] = useState(false);
  
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      title: "",
    },
  })

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true)
    try {
      const res = await axiosInstance.post("/project", { title: data.title })   
       toast.success(res.data.msg)
      form.reset()
      
    } catch (error) {
      console.error("Error creating project:", error)
    }
    finally{
        setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-6"
        >
          <h1 className="text-xl font-semibold text-gray-800">Create Project</h1>
          <p className="text-sm text-gray-500">
            Create a new project to get started with the endpoints.
          </p>

          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="My new project" {...field} />
                </FormControl>
                <FormDescription>
                  This will be your project’s display name.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center justify-end">
            <Button type="submit">{!loading ? 'Create' : 'Loading...'}</Button>
          </div>
        </form>
      </Form>
    </main>
  )
}
