import BookDetailsTag from "./BookDetailsTag";

const BDAllTag = ({ tags}) => {
    return (
        <div className='flex gap-5 items-center'>
            <span className='text-base font-bold'>Tag</span>
            {
                tags.map((tag, index) => <BookDetailsTag key={index} tag={tag} />)
            }
        </div>
    );
};

export default BDAllTag;