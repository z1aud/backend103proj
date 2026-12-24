import _ from 'lodash';
import { sql } from '@/lib.db'; //our other file
import { NextResponse } from 'next/server'; 

//
export async function GET() {
    const data = await sql` //varaible for whole table
        SELECT * FROM my_table ORDER BY due_date
        `;
    return Response.json({rows: data}, {status : 200 });
    //returning everything
    //converting to json
}


export async function POST (request) { //body is all the data info passedd in from frontend
    const body = await readJson (request); 
    if (!body) return error('request must be in json', 400);

    //
    const due_date = body.due_date;
    const assignment_name = body.assignment;
    const hours = body.hours ?? 1;  //! smth means make sure something is there
    const is_complete = body.completed;
       
    //validate input very important
    if(!assignment_name) return error('must have name', 400);
    if(!hours) return error('must have hours', 400);
    if(!due_date) return error('must have date', 400);
    if(!_.isBoolean(is_complete)) return error('must have completed or not', 400);

    // make sure all of the constants have been gathered in
    const [AssignmentRow] = await sql`
    INSERT INTO my_table (due_date, assignment_name, hours, is_complete);
    VALUES(${due_date}, ${assignment}, ${hours},${completed})
    RETURNING *`;

    return Response.json(assignment, { status: 201});


}


