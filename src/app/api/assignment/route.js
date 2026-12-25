
import { sql } from '../../lib/db';
import { NextResponse } from 'next/server';

//returning everything
    //converting to json
     //varaible for whole table
export async function GET() {
    const data = await sql`
        SELECT * FROM my_table ORDER BY due_date
        `;
    return Response.json({rows: data}, {status : 200 });

}


export async function POST (request) { //body is all the data info passedd in from frontend
    const body = await request.json(); 
    if (!body) {
    return Response.json(
        { error: 'request must be in json' },
        { status: 400 }
    );
}

    //
    const due_date = Number(body.due_date.replaceAll("-", ""));  
    const assignment_name = body.assignment;
    const hours = body.hours ?? 1;  //! smth means make sure something is there
    const is_complete = body.completed;
       
    //validate input very important
    if(!assignment_name){
        return Response.json({error: `must have name`}, {status: 400});
    } 
    if(!hours){
        return Response.json({error: `must have hours`}, {status: 400});
    } 
    if(!due_date){
        return Response.json({error: `must have date`}, {status: 400});
    } 
   if (typeof is_complete !== "boolean") {
        return Response.json({error: `must have completed or not`}, {status: 400});
    } 
    
    
    // make sure all of the constants have been gathered in
    const [assignmentRow] = await sql`
    INSERT INTO my_table (due_date, assignment_name, hours, is_complete)
    VALUES(${due_date}, ${assignment_name}, ${hours},${is_complete})
    RETURNING *`;

    return Response.json(assignmentRow, { status: 201});


}


