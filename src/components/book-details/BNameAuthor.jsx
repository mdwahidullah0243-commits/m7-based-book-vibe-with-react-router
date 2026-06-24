
const BNameAuthor = ({ book }) => {
    const {bookName, author} = book;

    return (
        <div className='space-y-3'>
            <h2 className='text-[40px] font-bold playfair-display'>
                {bookName}
            </h2>
            <p className='text-slate-700 font-medium'>
                By : {author}
            </p>
        </div>
    );
};

export default BNameAuthor;