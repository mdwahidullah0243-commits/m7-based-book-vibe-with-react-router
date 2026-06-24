import { FiMapPin } from "react-icons/fi";
import ListedBookTag from "./ListedBookTag";
import { LuNotepadText, LuUsers } from "react-icons/lu";
import { NavLink } from "react-router";

const ListedBookCard = ({ book }) => {
    const { bookId, image, bookName, author, tags, totalPages, rating, category, yearOfPublishing, publisher } = book;

    return (
        <div className='flex gap-10 border border-slate-300 rounded-xl p-6'>
            <div className='bg-slate-300 rounded-xl px-15 py-10'>
                <img className='w-40 h-50 rounded-xl shadow-2xl/30' src={image} alt="" />
            </div>

            <div className='flex flex-col justify-between'>
                <div className='space-y-7'>
                    <div className='space-y-5'>
                        <h2 className='text-2xl font-bold playfair-display'>
                            {bookName}
                        </h2>
                        <p className='text-base font-medium text-slate-700'>
                            By : {author}
                        </p>
                    </div>

                    <div className='flex items-center gap-5'>
                        <p className='text-lg font-bold'>Tag</p>
                        {
                            tags.map((tag, index) => <ListedBookTag key={index} tag={tag} />)
                        }           
                        <p className='flex items-center gap-2 text-base font-medium text-slate-700'>
                            <FiMapPin className="text-lg" />
                            <span>Year of Publishing: {yearOfPublishing}</span>
                        </p>
                    </div>

                    <div className='flex items-center gap-10 text-base font-medium text-slate-700'>
                        <p className='flex items-center gap-2'>
                            <LuUsers className="text-lg" />
                            <span>Publisher: {publisher}</span>
                        </p>
                        <p className='flex items-center gap-2'>
                            <LuNotepadText className="text-lg" />
                            <span>Page: {totalPages}</span>
                        </p>
                    </div>
                </div>

                <div className='flex items-center gap-5'>
                    <div className="badge badge-soft badge-info h-auto py-2 px-5 rounded-full text-lg">Category: {category}</div>
                    <div className="badge badge-soft badge-warning h-auto py-2 px-5 rounded-full text-lg">Rating: {rating}</div>
                    <NavLink to={`/book-details/${bookId}`} className='btn bg-[#23BE0A] rounded-full text-white h-auto py-2 px-5 text-lg'>View Details</NavLink>
                </div>
            </div>
        </div>
    );
};

export default ListedBookCard;