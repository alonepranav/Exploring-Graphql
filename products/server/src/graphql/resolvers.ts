import { Product } from "../db/schema/Product.schema";

const generateProductId = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

export const resolvers = {
    Query: {
        products: async () => {
            try {
                const r = await Product.find();
                return r;
            } catch (error) {
                return null;
            }
        },

        product: async (_: any, args: { productId: string }) => {
            try {
                const r = await Product.findOne({ productId: args.productId });
                return r;
            } catch (error) {
                return null;
            }
        }
    },

    Mutation: {
        createProduct: async (_: any, args: { title: string; description: string; price: number; image: string[]; category: string }) => {
            if (!args.title || args.title.trim().length === 0)
                throw new Error("Title is required and cannot be empty");
            if (!args.description || args.description.trim().length === 0)
                throw new Error("Description is required and cannot be empty");
            if (args.description.length > 1000)
                throw new Error("Description must not exceed 1000 characters");
            if (args.price === null || args.price === undefined || args.price <= 0)
                throw new Error("Price is required");
            if (!args.image || !Array.isArray(args.image) || args.image.length === 0)
                throw new Error("At least one image is required");
            if (!args.category || args.category.trim().length === 0)
                throw new Error("Category is required and cannot be empty");

            try {
                const newProduct = new Product({
                    productId: generateProductId(),
                    title: args.title,
                    description: args.description,
                    price: args.price,
                    image: args.image,
                    category: args.category
                });
                const savedProduct = await newProduct.save();

                return { success: true, product: savedProduct, message: "Product created successfully" };
            } catch (error) {
                console.log(error);
                return { success: false, product: null, message: "Failed to create product" };
            }
        },

        updateProduct: async (_: any, args: {
            productId: string;
            title: string;
            description: string;
            price: number;
            image: string[];
            category: string
        }) => {
            try {
                const updatedProduct = await Product.findOneAndUpdate(
                    { productId: args.productId },
                    {
                        title: args.title,
                        description: args.description,
                        price: args.price,
                        image: args.image,
                        category: args.category
                    },
                    { new: true }
                );
                if (!updatedProduct) {
                    return { success: false, productId: args.productId, message: "Product not found" };
                }
                return { success: true, productId: args.productId, message: "Product updated successfully" };
            } catch (error) {
                console.log(error);
                return { success: false, productId: args.productId, message: "Failed to update product" };
            }
        },


        deleteProduct: async (_: any, args: { productId: string }) => {
            try {
                const deletedProduct = await Product.findOneAndDelete({ productId: args.productId });
                if (!deletedProduct) {
                    return { success: false, productId: args.productId, message: "Product not found" };
                }
                return { success: true, productId: args.productId, message: "Product deleted successfully" };
            } catch (error) {
                console.log(error);
                return { success: false, productId: args.productId, message: "Failed to delete product" };
            }
        }
    }
}
