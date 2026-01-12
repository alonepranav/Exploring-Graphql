import mongoose, { Schema, Document, model } from 'mongoose';

export interface IProduct extends Document {
    productId: string
    title: string;
    description: string;
    price: number;
    image: string[];
    category: string;
}

export const ProductSchema = new Schema<IProduct>(
    {
        productId: {
            type: String,
            unique: true,
            required: true,
            trim: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        price: {
            type: Number,
            required: true
        },
        image: {
            type: [String],
            required: true
        },
        category: {
            type: String,
            required: true
        },
    },
    {
        timestamps: true,
    }
);


export const Product = mongoose.models.Product || model<IProduct>('Product', ProductSchema);