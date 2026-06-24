import heroImg from '../../assets/hero_img.jpg';

const Banner = () => {
    return (
        <div className="w-10/12 mx-auto hero bg-[#F3F3F3] min-h-[70vh] my-12 rounded-xl">
            <div className="w-full hero-content flex-col md:flex-row-reverse justify-center md:gap-10 lg:gap-40">
                <img
                    src={heroImg}
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div className='space-y-10'>
                    <h1 className="text-5xl/15 font-bold playfair-display">
                        Books to freshen up <br />
                        your bookshelf
                    </h1>

                    <button className="btn text-white bg-[#23BE0A] shadow-none text-shadow-none font-inter text-base">
                        View The List
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Banner;