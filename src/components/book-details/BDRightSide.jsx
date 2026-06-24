import BDAllTag from './BDAllTag';
import BNameAuthor from './BNameAuthor';
import ReadWishlistBtn from './ReadWishlistBtn';

const BDRightSide = ({ book }) => {
    const {
        category,
        review,
        rating,
        tags,
        totalPages,
        yearOfPublishing,
        publisher
    } = book;

    return (
        <div className='space-y-6'>
            <BNameAuthor book={book} />

            <p className='text-slate-700 text-base font-medium border-y border-slate-500 py-3'>
                {category}
            </p>

            <p>
                <span className='text-base font-bold'>Review :</span> {review}
            </p>

            <BDAllTag tags={tags} />

            <div className='flex items-center gap-17'>
                <div className='space-y-3'>
                    <p className='text-slate-700 text-base font-medium'>Number of Pages:</p>
                    <p className='text-slate-700 text-base font-medium'>Publisher:</p>
                    <p className='text-slate-700 text-base font-medium'>Year of Publishing:</p>
                    <p className='text-slate-700 text-base font-medium'>Rating:</p>
                </div>

                <div className='space-y-3'>
                    <p className='font-semibold'>{totalPages}</p>
                    <p className='font-semibold'>{publisher}</p>
                    <p className='font-semibold'>{yearOfPublishing}</p>
                    <p className='font-semibold'>{rating}</p>
                </div>
            </div>

            <ReadWishlistBtn book={book} />
        </div>
    );
};

export default BDRightSide;