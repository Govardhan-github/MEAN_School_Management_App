const Event = require("../Models/Event.Model");

const createEventController = async (req, res) => {
    try {
        const { title, description, shortDescription, date, location } = req.body;

        if (!title || !description || !shortDescription || !date || !location) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const eventObj = Event({ title, description, shortDescription, date, location });
        await eventObj.save();

        res.status(201).json({ status: "Y", message: "Event created successfully" });


    } catch (error) {
        res.status(500).json({ status: "N", error: "Internal server Error" });

    }
}


const getEventController = async (req, res) => {
    try {
        const events = await Event.find();

        if (!events || events.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" })
        }
        return res.status(200).json({ status: "Y", message: "Success", data: events })
    } catch (err) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const deleteEventController = async (req, res) => {
    try {
        const id = req.params.id;
        const event = await Event.findByIdAndDelete(id);
        if (!event) {
            return res.status().json({ status: "Y", message: "No data found" })
        }
        return res.status(200).json({ status: "Y", message: "event is deleted" })

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const updateEventController = async (req, res) => {
    try {
        const id = req.params.id;

        const { title, description, shortDescription, date, location } = req.body;

        if (!title || !description || !shortDescription || !date || !location) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const event = await Event.findById(id);
        if (!event) {
            return res.status(400).json({ status: "Y", message: "No Event found" })

        }
        const eventObj = Event({ title, description, shortDescription, date, location });
        const updateEvent = await Event.findByIdAndUpdate(id, eventObj)
        if (updateEvent) {
            return res.status(200).json({ status: "Y", message: "event is deleted" })
        }

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}





module.exports = {
    createEventController,
    getEventController,
    deleteEventController,
    updateEventController
}