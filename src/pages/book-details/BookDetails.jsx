import { useLoaderData, useParams } from "react-router";
import BookDetailsCard from "../../components/book-details/BookDetailsCard";

const BookDetails = () => {
    const { bookId } = useParams();
    const books = useLoaderData();
    
    const book = books.find(b => b.bookId === Number(bookId));

    return (
        <BookDetailsCard book={book} />
    );
};

export default BookDetails;