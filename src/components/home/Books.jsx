import { useEffect, useState } from "react";
import Loading from "../ui/Loading";
import Book from "./Book";

const Books = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchingAllBooks = async () => {
            setLoading(true);

            const res = await fetch('/booksData.json');
            const data = await res.json();

            setBooks(data);
            setLoading(false);
        };

        fetchingAllBooks();
    }, []);

    if(loading) {
        return <Loading />
    };

    return (
        <div className="w-10/12 mx-auto space-y-10 my-20">
            <h2 className="text-center text-4xl font-semibold">
                Books
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
                {
                    books.map(book => (
                        <Book key={book.bookId} book={book} />
                    ))
                }
            </div>
        </div>
    );
};

export default Books;