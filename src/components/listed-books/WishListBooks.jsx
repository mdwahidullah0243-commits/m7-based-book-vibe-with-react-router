import { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import ListedBookCard from "./ListedBookCard";

const WishListBooks = ({ sortingType }) => {
    const { wishList } = useContext(BookContext);

    if (sortingType === 'pages') {
        wishList.sort((a, b) => a.totalPages - b.totalPages);

    } else if (sortingType === 'rating') {
        wishList.sort((a, b) => a.rating - b.rating);

    } else if (sortingType === 'year') {
        wishList.sort((a, b) => a.yearOfPublishing - b.yearOfPublishing);
    }

    if (wishList.length === 0) {
        return (
            <div className='h-[50vh] bg-gray-100 rounded-xl flex justify-center items-center'>
                <p className='text-3xl font-semibold'>No wish list data found</p>
            </div>
        )
    };

    return (
        <div className="grid grid-cols-1 gap-6">
            {
                wishList.map(book => <ListedBookCard key={book.bookId} book={book} />)
            }
        </div>
    );
};

export default WishListBooks;