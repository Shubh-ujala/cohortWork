"use server"

import { prisma } from "@/lib/db"

export async function createTodo(title:string){
    const todo = await prisma.todo.create({
        data:{
            title:title
        }
    })

    return todo;
}


export async function getTodos(){
    try {
        const todos = await prisma.todo.findMany();
        return todos;
    } catch (error) {
        console.log(error);
        return [];
    }
}

async function updateTodo(id:string, completed:boolean){
    try {
        const updatedTodo = await prisma.todo.update({
            where:{
                id:id       
            },
            data:{
                completed:completed
            }
        });
        return updatedTodo;
    } catch (error) {
        console.log(error);
        return null;
    }
}      

async function deleteTodo(id:string){
    try {
        await prisma.todo.delete({
            where:{
                id:id
            }
        });
    } catch (error) {
        console.log(error);
    }
}