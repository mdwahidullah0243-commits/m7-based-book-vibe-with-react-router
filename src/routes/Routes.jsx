import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/home/Home";
import PagesToRead from "../pages/pages-to-read/PagesToRead";
import BookDetails from "../pages/book-details/BookDetails";
import ListedBooks from "../pages/listed-books/ListedBooks";
import Resources from "../pages/resources/Resources";
import ErrorPage from "../pages/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            { index: true, Component: Home },
            { path: '/listed-books', Component: ListedBooks },
            { path: '/pages-to-read', Component: PagesToRead },
            {
                path: '/book-details/:bookId',
                Component: BookDetails,
                loader: () => {
                    return fetch('/booksData.json')
                }
            },
            {path: '/resources', Component: Resources}
        ],
        errorElement: <ErrorPage />
    }
])