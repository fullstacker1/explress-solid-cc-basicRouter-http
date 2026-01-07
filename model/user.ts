import mongoose, { Schema } from "mongoose";

interface IUser {
    googleId?: string;
    name: string;
    email: string;
    picture?: string;
}

const UserSchema: Schema = new Schema({
    name: { type: String, required: true },
    googleId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    picture: { type: String }

})

export default mongoose.model<IUser>('User', UserSchema);