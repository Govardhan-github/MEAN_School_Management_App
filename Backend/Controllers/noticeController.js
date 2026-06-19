const Notice = require("../Models/Notice.Model");

const createNoticeController = async (req, res) => {
    try {
        const { title, description, date,category } = req.body;

        if (!title || !date || !description || !category ) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const noticeObj = Notice({ title, date, description,category });
        await noticeObj.save();

        res.status(201).json({ status: "Y", message: "Event created successfully" });


    } catch (error) {
        res.status(500).json({ status: "N", error: "Internal server Error" });

    }
}


const getNoticeController = async (req, res) => {
    try {
        const notices = await Notice.find();

        if (!notices || notices.length === 0) {
            return res.status(400).json({ status: "Y", message: "No notices found" })
        }
        return res.status(200).json({ status: "Y", message: "Success", data: notices })
    } catch (err) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const deleteNoticeController = async (req, res) => {
    try {
        const id = req.params.id;
        const notice = await Notice.findByIdAndDelete(id);
        if (!notice) {
            return res.status().json({ status: "Y", message: "No notice found" })
        }
        return res.status(200).json({ status: "Y", message: "Notice is deleted" })

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const updateNoticeController = async (req, res) => {
    try {
        const id = req.params.id;

        const { title, date, description,category } = req.body;

        if (!title || !date || !description || !category) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const notice = await Notice.findById(id);
        if (!notice) {
            return res.status(400).json({ status: "Y", message: "No Notice found" })

        }
        const noticeObj = Notice({ title, date, description,category });
        const updateNotice = await Notice.findByIdAndUpdate(id, eventObj)
        if (updateNotice) {
            return res.status(200).json({ status: "Y", message: "Notice is Updated" })
        }

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}





module.exports = {
    createNoticeController,
    getNoticeController,
    deleteNoticeController,
    updateNoticeController
}