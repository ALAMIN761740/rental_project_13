import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({

    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
        index: true
    },
    title:{
        type: String,
        required: true,
        trim: true,
        maxLength: 120
    },
    description:{
        type: String,
        required: true,
        maxLength: 3000
    },
    category:{
        type: String,
        required:true,
        enum : [
            'sublet',
            'hostel',
            'bachelor-flat',
            'mess-seat',
            'daily-room',
            'hourly-room',
            'meeting-room',
            'event-space',
            'storage-space',
            'garage',
            'others'
        ],
        index: true
    },
    district:{
        type: String,
        required: true,
        index: true
    },
    area:{
        type: String,
        required: true,
        index: true
    },
    addressDetails:{
        type: String,
        default:""
    },
    servicesCharge:{
        type: Number,Min: 0, default:0
    },
    utilityCharge:{
        type: Number,Min: 0, default:0
    },
    rentalUnits:{
        type: String,
        required: true,
        enum:[
            'hour', 'day','month','long_time'
        ],
        index: true
    },
    houseRules:{
        type:String,
        default:""
    },
    photos:[
        {
            type: String
        }
    ],
    status:{
        type: String,
        enum:[
            'available',
            'booked',
            'unavailable',
            'rented-out'
        ],
        index: true,
    },
    views:{type: Number, default:0},
    verified:{type: Boolean, default:false}
},
{timestamps: true}
);



listingSchema.index({district:1, area:1, category:1,status});
export default mongoose.model("Listing", listingSchema);
