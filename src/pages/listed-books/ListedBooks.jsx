import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import 'react-tabs/style/react-tabs.css';
import ReadListBooks from "../../components/listed-books/ReadListBooks";
import WishListBooks from "../../components/listed-books/WishListBooks";

const ListedBooks = () => {
    const [openedTab, setOpenedTab] = useState('read');
    const [sortingType, setSortingType] = useState('pages');

    return (
        <div className='w-11/12 mx-auto mt-10'>
            <div className='bg-slate-200 rounded-2xl py-8'>
                <h2 className='text-center text-3xl font-bold'>Book</h2>
            </div>

            <div className='flex justify-center my-6'>
                <div className="dropdown dropdown-center">
                    <button className='btn shadow-none text-shadow-none text-base items-center rounded-lg gap-2 bg-[#23BE0A] text-white'>
                        <span>Sort By: {sortingType}</span>
                        <FaChevronDown />
                    </button>

                    <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm text-slate-700 font-semibold">
                        <li onClick={() => setSortingType('pages')}>
                            <a>Number of Pages</a>
                        </li>
                        <li onClick={() => setSortingType('rating')}>
                            <a>Rating</a>
                        </li>
                        <li onClick={() => setSortingType('year')}>
                            <a>Publisher Year</a>
                        </li>
                    </ul>
                </div>
            </div>

            <Tabs>
                <TabList>
                    <Tab onClick={() => setOpenedTab('read')}>
                        <span className={`text-lg font-medium ${openedTab === 'read' ? 'text-black' : 'text-slate-500'}`}>Read Books</span>
                    </Tab>
                    <Tab onClick={() => setOpenedTab('wishlist')}>
                        <span className={`text-lg font-medium ${openedTab === 'wishlist' ? 'text-black' : 'text-slate-500'}`}>Wishlist Books</span>
                    </Tab>
                </TabList>

                <div className='mt-10'>
                    <TabPanel>
                        <ReadListBooks sortingType={sortingType} />
                    </TabPanel>
                    <TabPanel>
                        <WishListBooks sortingType={sortingType} />
                    </TabPanel>
                </div>
            </Tabs>
        </div>
    );
};

export default ListedBooks;