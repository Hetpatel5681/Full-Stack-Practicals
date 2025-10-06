import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale } from 'chart.js';
Chart.register(ArcElement, BarElement, CategoryScale, LinearScale);


const Dashboard = () => {
    const [stats, setStats] = useState({});
    const [selectedCategory, setSelectedCategory] = useState("");
    const [subcategoryCount, setSubcategoryCount] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            window.location.href = "/login";
            return;
        }

        axios.get("http://localhost:4000/api/admin/dashboard-summary", {
            headers: { token: token }
        })
            .then((res) => setStats(res.data))
            .catch((err) => console.error("Dashboard API Error:", err.response?.data || err.message));
    }, []);


    const handleSubcategoryClick = (cat) => {
        if (selectedCategory === cat) {
            setSelectedCategory("");
            setSubcategoryCount(null);
        } else {
            setSelectedCategory(cat);
            axios.get(`http://localhost:4000/api/admin/subcategory-count/${cat}`)
                .then((res) => setSubcategoryCount(res.data.count))
                .catch((err) => console.error(err));
        }
    };


    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-semibold mb-6">Admin Dashboard</h1>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {/* Cards */}
                <div className="bg-white p-4 shadow rounded-xl text-center">
                    <h2 className="text-lg font-semibold">Total Orders</h2>
                    <p className="text-xl text-black-600">{stats.totalOrders ?? "Loading..."}</p>
                </div>
                <div className="bg-white p-4 shadow rounded-xl text-center">
                    <h2 className="text-lg font-semibold">Total Products</h2>
                    <p className="text-xl text-black-600">{stats.totalProducts ?? "Loading..."}</p>
                </div>
                <div className="bg-white p-4 shadow rounded-xl text-center">
                    <h2 className="text-lg font-semibold">Total Subcategories</h2>
                    <p className="text-xl text-black-600">{stats.totalSubcategories ?? "Loading..."}</p>
                </div>
                <div className="bg-white p-4 shadow rounded-xl text-center">
                    <h2 className="text-lg font-semibold">Revenue</h2>
                    <p className="text-xl text-black-600">₹{stats.revenue ?? "Loading..."}</p>
                </div>
            </div>

            {/* Subcategory Buttons */}
            <div>
                <h2 className="text-xl font-bold mb-4">Subcategories</h2>
                <div className="flex flex-wrap gap-3">
                    {(stats.subcategories || []).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => handleSubcategoryClick(cat)}
                            className={`px-4 py-2 rounded-xl shadow ${selectedCategory === cat ? "bg-blue-600 text-white" : "bg-white hover:bg-blue-100"
                                }`}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Subcategory Count Display */}
                {selectedCategory && subcategoryCount !== null && (
                    <div className="mt-4 bg-white p-4 rounded-xl shadow">
                        <p className="text-lg">
                            <strong>{selectedCategory.toUpperCase()}</strong> has{" "}
                            <span className="text-blue-600 font-bold">{subcategoryCount}</span> products.
                        </p>
                    </div>
                )}
            </div>

            {/* Charts Section */}
            {(stats.subcategories && stats.subcategoryCounts) && (
                <div className="grid grid-cols-1 gap-6 mt-10">
                    <div className="bg-white p-6 rounded-xl shadow w-full">
                        <h3 className="text-xl font-semibold mb-4">Product Distribution (Bar)</h3>
                        <Bar
                            data={{
                                labels: stats.subcategories,
                                datasets: [{
                                    label: "Number of Products",
                                    data: stats.subcategories.map(cat => stats.subcategoryCounts[cat] || 0),
                                    backgroundColor: "#60A5FA",
                                }],
                            }}
                            options={{
                                responsive: true,
                                plugins: { legend: { display: false } },
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Sales Chart */}
            {stats.subcategories && stats.subcategorySales && (
                <div className="grid grid-cols-1 gap-6 mt-10">
                    <div className="bg-white p-6 rounded-xl shadow w-full">
                        <h3 className="text-xl font-semibold mb-4">Sales by Subcategory (₹)</h3>
                        <Bar
                            data={{
                                labels: stats.subcategories,
                                datasets: [{
                                    label: "Sales (in ₹)",
                                    data: stats.subcategories.map(cat => stats.subcategorySales[cat] || 0),
                                    backgroundColor: "#34D399", // teal-400
                                }],
                            }}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: { display: false },
                                    tooltip: {
                                        callbacks: {
                                            label: (context) => `₹${context.raw}`
                                        }
                                    }
                                },
                                scales: {
                                    y: {
                                        beginAtZero: true,
                                        ticks: {
                                            callback: (value) => `₹${value}`
                                        }
                                    }
                                }
                            }}
                        />
                    </div>
                </div>
            )}

        </div>
    );
};



export default Dashboard;
