"use client"

import Loader from "@/components/Loader"
import CreateEndpoint from "@/components/project/CreateEndpoint"
import { axiosInstance } from "@/lib/axiosInstance"
import { use, useEffect, useState } from "react"

type Project = {
  id: string
  title: string
  user_id: string
  created_at: string
  updated_at: string
}

type Endpoint = {
  id: string
  path: string
  method: string
  schema: string
}

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const [project, setProject] = useState<Project | null>(null)
  const [endpoints, setEndpoints] = useState<Endpoint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { id } = use(params)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await axiosInstance.get(`/project/${id}`)
        setProject(res.data.project)
      } catch (err: any) {
        console.error(err)
        setError("Failed to load project")
      }
    }

    const getEndpointById = async (eid: string) => {
      const res = await axiosInstance.get(`/endpoint/${eid}`)
      console.log(res.data)
      return res.data.endpoint
    }

    const fetchEndpoints = async () => {
      try {
        const res = await axiosInstance.get(`/endpoint/${id}/endpoints`)
        const endpointIds: string[] = res.data.endPointIds || []

        const endpointsData = await Promise.all(
          endpointIds.map((eid) => getEndpointById(eid))
        )
        setEndpoints(endpointsData)
        console.log(endpointsData)
      } catch (err: any) {
        console.error(err)
        setError("Failed to load endpoints")
      }
    }

    if (id) {
      setLoading(true)
      Promise.all([fetchProject(), fetchEndpoints()])
        .catch(() => setError("Failed to load project data"))
        .finally(() => setLoading(false))
    }
  }, [id])

  if (loading) return <Loader />
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">{project?.title}</h1>

      {/* Create form */}
      {/* <CreateEndpoint id={id} /> */}

      {/* Show endpoints */}
      <div className="mt-8 space-y-4">
        <h2 className="text-xl font-medium">Endpoints</h2>
        {endpoints.length === 0 ? (
          <p className="text-gray-500">No endpoints yet.</p>
        ) : (
          <ul className="list-disc pl-6">
            {endpoints.map((ep) => (
              <li key={ep.id} className="text-gray-700">
                <code className="bg-gray-100 px-2 py-1 rounded">
                  {ep.id}| {ep.method} {ep.path}
                </code>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
