const Contact = require("../Models/Contact.Model");

const contactController = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !phone || !subject || !message) {
            return res.status(400).json({
                status: "N",
                error: "All fields are required"
            })
        }

        const contactObj = Contact({ name, email, phone, subject, message });
        await contactObj.save();

        res.status(201).json({ status: "Y", message: "Thank you we will contact you ASAP" });


    } catch (error) {
        res.status(500).json({ status: "N", error: "Internal server Error" });

    }
}


const getContact = async (req, res) => {
    try {
        const contacts = await Contact.find();

        if (!contacts || contacts.length === 0) {
            return res.status(400).json({ status: "Y", message: "No data found" })
        }
        return res.status(200).json({ status: "Y", message: "Success", data: contacts })
    } catch (err) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

const deleteContacts = async (req, res) => {
    try {
        const id = req.params.id;
        const contact = await Contact.findByIdAndDelete(id);
        if (!contact) {
            return res.status().json({ status: "Y", message: "No data found" })
        }
        return res.status(200).json({ status: "Y", message: "Data is deleted" })

    } catch (error) {
        return res.status(500).json({ status: "N", message: "Internal Server Error" })

    }
}

// const updateContact = async (req,res) =>{
    
// }





module.exports = {
    contactController,
    getContact,
    deleteContacts,
    // updateContact
}