import { getBooksByQuery, updateBook } from "@/lib/mongo/books";
import { parseQueryString } from "@/utils/utils";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const queryString = url.search.slice(1);
    
    const filters = parseQueryString(queryString);
    
    const { books, error } = await getBooksByQuery(filters);
    
    if (error) {
      console.error('Error fetching books:', error);
      return NextResponse.json({ error }, { status: 500 });
    }
    
    return NextResponse.json(books);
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
        { success: false, error: "Book ID is required" },
        { status: 400 }
      );
    }
    
    const { book, error } = await updateBook(_id, updateData);
    
    if (error) {
      console.error('Error updating book:', error);
      return NextResponse.json(
        { success: false, error },
        { status: 500 }
      );
    }
    
    if (!book) {
      return NextResponse.json(
        { success: false, error: "Book not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: "Book updated successfully",
      book
    });
  } catch (error) {
    console.error('Unexpected server error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update book' },
      { status: 500 }
    );
  }
}

