import BDRightSide from "./BDRightSide";

const BookDetailsCard = ({ book }) => {
    const { image } = book;

    return (
        <div className='w-8/12 md:w-11/12 lg:w-10/12 mx-auto my-12 grid md:grid-cols-2 gap-15'>
            <div className='bg-slate-300 rounded-xl p-8'>
                <img className='shadow-xl/30 w-full h-full rounded-xl' src={image} alt="" />
            </div>

            <BDRightSide book={book} />
        </div>
    );
};

export default BookDetailsCard;