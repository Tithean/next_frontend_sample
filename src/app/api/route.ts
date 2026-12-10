import { NextRequest } from "next/server";

export function GET(_request: NextRequest){

    const person = {
        'firstName': 'Jay',
        'lastName': 'Odinson',
        'age': 20,
        'isSingled': true
    }
    console.log(person)

    return Response.json(person)
}