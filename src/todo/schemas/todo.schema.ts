import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type TodoDocument = HydratedDocument<Todo>


@Schema({timestamps : true, versionKey : false})
export class Todo {

    @Prop({required : true})
    name : string

    @Prop()
    description? : string

    @Prop({default : false})
    is_completed : boolean
    
}

export const TodoSchema = SchemaFactory.createForClass(Todo)