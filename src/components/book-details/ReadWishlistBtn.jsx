import { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import { toast } from "react-toastify";

const ReadWishlistBtn = ({ book }) => {
    const { readList, setReadList, wishList, setWishList } = useContext(BookContext);

    const handleMarkAsRead = () => {
        const isExistingBookInReadList = readList.find(b => b.bookId === book.bookId);

        if (isExistingBookInReadList) {
            return toast.warn(`${book.bookName} - is already exist in read list`);
        };

        const isExistingBookInWishList = wishList.find(b => b.bookId === book.bookId);

        if (isExistingBookInWishList) {
            return toast.error(`${book.bookName} - is already exist in wish list`);
        };

        const addedBookInReadList = [...readList, book];
        setReadList(addedBookInReadList);

        toast.success(`${book.bookName} - added to read list`)
    };

    const handleWishList = () => {
        const isExistingBookInWishList = wishList.find(b => b.bookId === book.bookId);

        if (isExistingBookInWishList) {
            return toast.warn(`${book.bookName} - is already exist in wish list`);
        };

        const isExistingBookInReadList = readList.find(b => b.bookId === book.bookId);

        if (isExistingBookInReadList) {
            return toast.error(`${book.bookName} - is already exist in read list`);
        };

        const addedBookInWishList = [...wishList, book];
        setWishList(addedBookInWishList);

        toast.success(`${book.bookName} - added to wish list`);
    };

    return (
        <div className='flex items-center gap-3'>
            <button
                onClick={handleMarkAsRead}
                className='btn bg-none border-slate-500 py-2 px-4 h-auto'>
                Mark as Read
            </button>
            
            <button
                onClick={handleWishList}
                className='btn bg-[#50B1C9] text-white py-2 px-4 h-auto'>
                Add to Wishlist
            </button>
        </div>
    );
};

export default ReadWishlistBtn;