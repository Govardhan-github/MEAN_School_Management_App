const Teacher = require("../Models/Teacher.Model");

const createTeacherController = async (req, res) => {
    try {
        const { name, subject, designation, bio, image } = req.body;

        if (!name || !subject || !designation || !bio || !image) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const teacherObj = Teacher({ name, email, phone, subject, message });
        await teacherObj.save();

        res.status(201).json({ status: "Y", message: "Thank you we will contact you ASAP" });


    } catch (error) {
        res.status(500).json({ status: "N", error: "Internal server Error" });

    }
}


const getTeacherController = async (req, res) => {
    try {
        const teachers = await Teacher.find();

        if (!teachers || teachers.length === 0) {
            return res.status(400).json({ status: "Y", message: "No teachers found" })
        }
        return res.status(200).json({ status: "Y", message: "Success", data: teachers })
    } catch (err) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const deleteTeacherController = async (req, res) => {
    try {
        const id = req.params.id;
        const teacher = await Teacher.findByIdAndDelete(id);
        if (!teacher) {
            return res.status().json({ status: "Y", message: "No teacher found" })
        }
        return res.status(200).json({ status: "Y", message: "Teacher is deleted" })

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const updateTeacherController = async (req, res) => {
    try {
        const id = req.params.id;
        const existTeacher = await Teacher.findById(id);
        if (!existTeacher) {
            return res.status().json({ status: "Y", message: "No teacher found" })
        }

        const existTeacherObj = await Teacher({ name, subject, designation, bio, image })
        const updateExistTeacher = await Teacher.findByIdAndUpdate(id, existTeacherObj);
        if (updateExistTeacher) {
            return res.status(200).json({ status: "Y", message: "Teacher is Updated" })
        }


    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }

}





module.exports = {
    createTeacherController,
    getTeacherController,
    deleteTeacherController,
    updateTeacherController
}