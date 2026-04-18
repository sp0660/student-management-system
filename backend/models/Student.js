const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({

    rollNo: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    semester: {
        type: String,
        required: true
    },

    address: {
        type: String
    },

    dob: {
        type: Date
    }

}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);