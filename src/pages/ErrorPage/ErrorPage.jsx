import { NavLink } from "react-router";

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
            <div className="text-center max-w-md">
                {/* Error Code */}
                <h1 className="text-7xl font-extrabold text-gray-800">404</h1>

                {/* Title */}
                <h2 className="mt-4 text-2xl font-semibold text-gray-700">
                    ⚠️ Page Not Found
                </h2>

                {/* Description */}
                <p className="mt-2 text-gray-500">
                    The page you are looking for doesn’t exist or has been moved.
                </p>

                {/* Buttons */}
                <div className="mt-6 flex justify-center gap-4">
                    <button
                        onClick={() => window.history.back()}
                        className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 transition"
                    >
                        Go Back
                    </button>

                    <NavLink
                        to="/"
                        className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
                    >
                        Go Home
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;