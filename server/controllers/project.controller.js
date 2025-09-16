const Project = require("../models/project.model")
const pool = require("../src/config/db")

const createProject = async (req,res) => {
    try {
        const {title} = req.body
        if(!title) return res.status(404).json({msg: "Title Not Provided"})
        const project = await pool.query(`
            INSERT INTO projects(id, title, user_id) VALUES($1, $2, $3) RETURNING *;
    `, [Math.floor(Math.random() * 10000), title, req.user.id])
        console.log(project)
        return res.status(201).json({msg: "New Project Created Successfully", project: project.rows[0]})
    } catch (error) {
        return res.status(500).json({msg: "Internal server error", desc: error.message})
    }
}

const getProjectById = async (req, res) => {
      try {
        const {id} = req.params
        if(!id) return res.status(404).json({msg: "Title Not Provided"})
        const project = await pool.query(`
            SELECT * FROM projects WHERE id = $1;
    `, [id])
        return res.status(201).json({msg: "Project Got Successfully", project: project.rows[0]})
    } catch (error) {
        return res.status(500).json({msg: "Internal server error", desc: error.message})
    }
}


module.exports = {createProject, getProjectById}