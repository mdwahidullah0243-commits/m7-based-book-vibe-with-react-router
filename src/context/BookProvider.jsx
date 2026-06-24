import { useState } from "react";
import { BookContext } from "./BookContext";

const BookProvider = ({ children }) => {
    const [readList, setReadList] = useState([]);
    const [wishList, setWishList] = useState([]);

    const data = {
        readList,
        setReadList,
        wishList,
        setWishList
    };

    return (
        <BookContext value={data}>
            {children}
        </BookContext>
    );
};

export default BookProvider;