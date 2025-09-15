const Project = require("../models/project.model")

const createProject = async (req,res) => {
    try {
        const {title} = req.body
        if(!title) return res.status(404).json({msg: "Title Not Provided"})
        const newProject = new Project({title})
        await newProject.save()
        return res.status(201).json({msg: "New Project Created Successfully", project: newProject})
    } catch (error) {
        return res.status(500).json({msg: "Internal server error", desc: error.message})
    }
}
