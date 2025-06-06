import { getUsersByQuery, updateUser } from "@/lib/mongo/users";
import { parseQueryString } from "@/utils/utils";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const queryString = url.search.slice(1);
    console.log('Query string:', queryString);
    
    const filters = parseQueryString(queryString);
    console.log('Filters:', filters);
    
    const { users, error } = await getUsersByQuery(filters);
    
    if (error) {
      console.error('Error fetching books:', error);
      return NextResponse.json({ error }, { status: 500 });
    }
    
    return NextResponse.json(users);
  } catch (error) {
    console.error('Unexpected server error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { _id, ...updateData } = body;
    
    if (!_id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }
    
    // If password is being updated, hash it
    if (updateData.password) {
      const bcrypt = require('bcrypt');
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }
    
    const result = await updateUser(_id, updateData);
    
    if (result.error) {
      console.error('Error updating user:', result.error);
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }
    
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: "User updated successfully"
    });
  } catch (error) {
    console.error('Unexpected server error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update user' },
      { status: 500 }
    );
  }
}