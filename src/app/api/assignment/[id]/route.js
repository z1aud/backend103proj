
import { sql } from '../../../lib/db';

// GET: Find one assignment using its ID
export async function GET(request, { params }) {
    const { id } = await params;
    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum <= 0) {
        return Response.json(
            { error: 'invalid id' },
            { status: 400 }
        );
    }

    const [row] = await sql`
        SELECT * FROM my_table
        WHERE id = ${idNum}
    `;

    if (!row) {
        return Response.json(
            { error: 'assignment was not found' },
            { status: 404 }
        );
    }

    return Response.json(row, { status: 200 });
}


// PATCH: Update whether an assignment is completed
export async function PATCH(request, { params }) {
    const { id } = await params;
    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum <= 0) {
        return Response.json(
            { error: 'invalid id' },
            { status: 400 }
        );
    }

    const body = await request.json();

    if (!body || typeof body.completed !== 'boolean') {
        return Response.json(
            { error: 'completed must be a Boolean value' },
            { status: 400 }
        );
    }

    const is_complete = body.completed;

    const [assignmentRow] = await sql`
        UPDATE my_table
        SET is_complete = ${is_complete}
        WHERE id = ${idNum}
        RETURNING *
    `;

    if (!assignmentRow) {
        return Response.json(
            { error: 'no assignment found' },
            { status: 404 }
        );
    }

    return Response.json(assignmentRow, { status: 200 });
}


// DELETE: Delete an assignment using its ID
export async function DELETE(request, { params }) {
    const { id } = await params;
    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum <= 0) {
        return Response.json(
            { error: 'enter valid id' },
            { status: 400 }
        );
    }

    const [assignmentRow] = await sql`
        DELETE FROM my_table
        WHERE id = ${idNum}
        RETURNING *
    `;

    if (!assignmentRow) {
        return Response.json(
            { error: 'no assignment found' },
            { status: 404 }
        );
    }

    return Response.json(assignmentRow, { status: 200 });
}
