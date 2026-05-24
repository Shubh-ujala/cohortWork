import { NextRequest, NextResponse } from "next/server";

import {prisma} from "@/lib/db"

export async function GET(){
    try {
        // returns all the todos
        const todos = await prisma.todo.findMany();

        return NextResponse.json({
            success:true,
            data:todos
        },{status:200})
    } catch (error) {
        return NextResponse.json({
            success:false,
            error:"Failed to fetch todos"
        },{status:500})
    }
}

export async function POST(request:NextRequest){
    try {
        //getting title from body
        const {title} = await request.json();
        
        if(!title){
            return NextResponse.json({
                success:false,
                error:'Title is required'
            },{status:400})
        }
        
        const todo = await prisma.todo.create({
            data:{
             title:title
            }
        })

        return NextResponse.json({
            success:true,
            data:todo
        },{status:201})
    } catch (error) {
        return NextResponse.json({
            success:false,
            error:"Failed to create todos"
        },{status:500}) 
    }
}


