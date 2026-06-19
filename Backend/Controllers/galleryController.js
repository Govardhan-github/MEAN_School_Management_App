const Gallery = require("../Models/Gallery.Model");

const createGalleryController = async (req, res) => {
    try {
        const { title, imageUrl, date } = req.body;

        if (!title || !date || !imageUrl) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const eventObj = Gallery({ title, date, imageUrl });
        await eventObj.save();

        res.status(201).json({ status: "Y", message: "Event created successfully" });


    } catch (error) {
        res.status(500).json({ status: "N", error: "Internal server Error" });

    }
}


const getGalleryController = async (req, res) => {
    try {
        const gallery = await Gallery.find();

        if (!gallery || gallery.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" })
        }
        return res.status(200).json({ status: "Y", message: "Success", data: gallery })
    } catch (err) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const deleteGalleryController = async (req, res) => {
    try {
        const id = req.params.id;
        const event = await Gallery.findByIdAndDelete(id);
        if (!event) {
            return res.status().json({ status: "Y", message: "No data found" })
        }
        return res.status(200).json({ status: "Y", message: "Gallery is deleted" })

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const updateGalleryController = async (req, res) => {
    try {
        const id = req.params.id;

        const { title, date, imageUrl } = req.body;

        if (!title || !date || !imageUrl) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const event = await Gallery.findById(id);
        if (!event) {
            return res.status(400).json({ status: "Y", message: "No Gallery found" })

        }
        const eventObj = Event({ title, date, imageUrl });
        const updateGallery = await Event.findByIdAndUpdate(id, eventObj)
        if (updateGallery) {
            return res.status(200).json({ status: "Y", message: "Gallery is Updated" })
        }

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}





module.exports = {
    createGalleryController,
    getGalleryController,
    deleteGalleryController,
    updateGalleryController
}