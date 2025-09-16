"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { axiosInstance } from "@/lib/axiosInstance"

const methodsList = ["GET", "POST", "PUT", "DELETE", "PATCH"]

// ✅ Validation schema
const FormSchema = z.object({
  path: z.string().min(1, "Path is required"),
  methods: z.string().min(1, "At least one method is required"),
  schema: z.string().refine(
    (val) => {
      try {
        JSON.parse(val)
        return true
      } catch {
        return false
      }
    },
    { message: "Schema must be valid JSON" }
  ),
})

type CreateEndpointProp = {
  id: string
}
export default function CreateEndpoint({id} : CreateEndpointProp) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      path: "",
      methods: "",
      schema: "{}",
    },
  })

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    const payload = {
      ...data,
      methods: [data.methods], // convert to array
      schema: JSON.parse(data.schema),
    }
    console.log("Submit:", payload)
    await axiosInstance.post(`/endpoint/${id}`, payload)
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="mb-2 text-2xl font-semibold text-gray-800">Create Endpoint</h1>
        <p className="mb-6 text-sm text-gray-500">
          Define an API endpoint with its path, methods, and JSON schema.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Path */}
            <FormField
              control={form.control}
              name="path"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Path</FormLabel>
                  <FormControl>
                    <Input placeholder="/users" {...field} />
                  </FormControl>
                  <FormDescription>
                    Enter the route path for this endpoint.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Methods */}
            <FormField
              control={form.control}
              name="methods"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Method</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {methodsList.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Choose the HTTP method for this endpoint.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Schema */}
            <FormField
              control={form.control}
              name="schema"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Schema (JSON)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder='{ "type": "object", "properties": {} }'
                      className="font-mono text-sm"
                      rows={6}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Define the request/response schema as JSON.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end">
              <Button type="submit">Create</Button>
            </div>
          </form>
        </Form>
      </div>
    </main>
  )
}
