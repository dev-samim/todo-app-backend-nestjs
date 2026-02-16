import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";


@Schema({timestamps : true , versionKey : false})
export class User{
    @Prop({required : true})
    username : string

    @Prop({required : true})
    email : string

    @Prop({required : true, select : false})
    password : string
    
}

export const UserSchema = SchemaFactory.createForClass(User)


UserSchema.virtual("todos", {
    ref : "Todo",
    localField : "_id",
    foreignField : "user"
})