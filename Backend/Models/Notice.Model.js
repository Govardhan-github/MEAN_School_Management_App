const { default: mongoose } = require("mongoose");

const noticeModel = new mongoose.Schema({
    title : {
        type: String,
        required : true
    },
        description : {
        type: String,
        required : true
    },
      
        date : {
        type: Date,
        required : true
    },
        category : {
        type: String,
        required : true
    }

},
{
    timestamps : true
}


);


const Notice = mongoose.model("Notice",noticeModel)

module.exports = Notice;