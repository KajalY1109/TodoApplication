// import { number, string } from "joi";
import mongoose, { Schema } from "mongoose";

const project = new mongoose.Schema({
    userRefernce: { type: Schema.Types.ObjectId, ref: "Users", required: true },
    title: {
        type: String,
        unique: true // `email` must be unique
    },
    description: String,
    task: [
        {
            id: Number,
            title: String,
            description: String,
            order: Number,
            stage: String,
            index: Number,
            attachment: [
                { type: String, url: String }
            ],
            created_at: { type: Date, default: Date.now },
            updated_at: { type: Date, default: Date.now },
        }
    ]
}, { timestamps: true })


export default mongoose.model('Project', project);