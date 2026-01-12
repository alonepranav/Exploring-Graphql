import User from "../db/User.schema.ts";


export async function Get_Users() {
    try {
        const r = await User.find();
        console.log(r)
        return r;
    } catch (error) {
        return [];
    }
}



export async function Add_Users(_: any, { avatar, email, name, role }: { name: string, email: string, role: "admin" | "user", avatar: string }) {
    try {
        console.log({ name, email, role, avatar })
        const existinguser = await User.findOne({ email });
        console.log(existinguser);

        if (existinguser) {
            return { success: false, data: {}, message: "User already exist" }
        }

        const user = new User({ name, email, role, avatar });
        const r = await user.save();
        console.log(r)
        return { success: true, message: "User added successfuly", user: r };
    } catch (error) {
        // console.log(error)
        return { success: false, data: {}, message: "Server error" }
    }
}