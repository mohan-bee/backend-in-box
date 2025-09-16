const { endpointGet } = require("../endpoints/endpoint")
const pool = require("../src/config/db")
const createEndPoints = async (req, res) => {
  try {
    const { path, methods, schema } = req.body
    const { projectId } = req.params

    if (!projectId) {
      return res.status(400).json({ msg: "Missing projectId in params" })
    }

    // 1. Insert into endpoints (let Postgres generate id)
    const endpoint = await pool.query(
      `INSERT INTO endpoints(path, methods, schema) 
       VALUES($1, $2, $3) RETURNING *`,
      [path, JSON.stringify(methods), JSON.stringify(schema)]
    )

    const endpointId = endpoint.rows[0].id
    // 2. Link endpoint to project
    await pool.query(
      `INSERT INTO project_endpoints(project_id, endpoint_id) VALUES($1, $2);`,
      [parseInt(projectId, 10), endpointId]
    )
    endpointGet(projectId, endpoint.rows[0].path)
    return res.status(201).json({
      msg: "Endpoint created successfully",
      endpoint: endpoint.rows[0],
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ msg: "Internal server error", desc: error.message })
  }
}


const getEndPointsByProjectId = async (req,res) => {
    try {
        const {projectId} = req.params
        
        const endPointIds = await pool.query(`
            SELECT array_agg(endpoint_id) as endpoint_ids FROM project_endpoints WHERE project_id = $1;
            `, [projectId])
        console.log(endPointIds)
        return res.status(200).json({msg: "Endpoints Got Successfully", endPointIds: endPointIds.rows[0].endpoint_ids})
    } catch (error) {
        return res.status(500).json({msg: "Internal server error", desc:error.message})
    }
}

const getEndPointById = async (req,res) => {
    try {
        const {id} = req.params

        const endpoint = await pool.query(`
            SELECT * FROM endpoints WHERE id = $1;
            `, [id])

        return res.status(200).json({msg: "Endpoint found successfully", endpoint:endpoint.rows[0]})
    } catch (error) {
        return res.status(500).json({msg: "Internal server error", desc:error.message})
    }
}
module.exports = {createEndPoints, getEndPointsByProjectId, getEndPointById}