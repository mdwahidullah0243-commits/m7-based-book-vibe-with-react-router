import { Bar, BarChart, Tooltip, XAxis, YAxis } from "recharts";
import FormatAxisTick from "../../components/chart/FormatAxisTick";
import RenderCustomBarLabel from "../../components/chart/renderCustomBarLabel";
import { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import TriangleBar from "../../components/chart/TriangleBar";

const PagesToRead = () => {
    const { readList } = useContext(BookContext);

    const readChartData = readList.map(book => {
        const data = {
            name: book.bookName,
            pages: book.totalPages
        };

        return data;
    });

    const margin = {
        top: 20,
        right: 30,
        left: 20,
        bottom: 25,
    };

    if (readList.length === 0) {
        return (
            <div className='w-10/12 mx-auto my-20 h-[50vh] bg-gray-100 rounded-xl flex justify-center items-center'>
                <p className='text-3xl font-semibold'>No read list data found</p>
            </div>
        )
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <BarChart width={900} height={300} data={readChartData} margin={margin}>
                <XAxis
                    dataKey="name"
                    tickFormatter={FormatAxisTick}
                    label={{ position: 'insideBottomRight', value: 'Book Name', offset: -10 }}
                />
                <YAxis label={{ position: 'insideTopLeft', value: 'Pages', angle: -90, dy: 50 }} />
                <Bar dataKey="pages" fill="#8884d8" label={RenderCustomBarLabel} shape={TriangleBar} />
                <Tooltip />
            </BarChart>
        </div>
    );
};

export default PagesToRead;