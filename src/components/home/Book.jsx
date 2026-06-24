import { NavLink } from "react-router";
import BookTag from "../ui/BookTag";
import { FaRegStar } from "react-icons/fa";

const Book = ({ book }) => {
    const { bookName, image, tags, author, category, rating, bookId } = book;

    return (
        <div className='shadow-sm border border-slate-300 rounded-xl p-5 space-y-5'>
            <NavLink to={`/book-details/${bookId}`}>
                <div className='cursor-pointer duration-200 hover:scale-105 bg-[#F3F3F3] rounded-xl flex justify-center items-center py-12'>
                    <img className='shadow-xl/30 w-[50%] h-55 rounded-xl' src={image} alt="" />
                </div>
            </NavLink>

            <div className='flex gap-5 text-[#23BE0A] font-medium mt-3'>
                {
                    tags.map((tag, index) => <BookTag key={index} tag={tag} />)
                }
            </div>

            <div className='space-y-2 pb-5 border-b border-dashed border-slate-400'>
                <h3 className='text-2xl font-bold playfair-display truncate line-clamp-1'>
                    {bookName}
                </h3>

                <p className='text-slate-700 font-medium'>
                    By : {author}
                </p>
            </div>

            <div className='flex justify-between text-slate-700 font-medium'>
                <span>{category}</span>
                <div className='flex items-center gap-2'>
                    <span>{rating}</span>
                    <FaRegStar />
                </div>
            </div>
        </div>
    );
};

export default Book;