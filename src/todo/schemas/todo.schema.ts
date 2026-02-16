import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types} from "mongoose";
import { User } from "src/user/schema/user.schema";

export type TodoDocument = HydratedDocument<Todo>


@Schema({timestamps : true, versionKey : false})
export class Todo {

    @Prop({required : true})
    name : string

    @Prop()
    description? : string

    @Prop({default : false})
    is_completed : boolean

    @Prop({type : Types.ObjectId, ref : "User", index : true, required : true})
    user: Types.ObjectId
    
}

export const TodoSchema = SchemaFactory.createForClass(Todo)