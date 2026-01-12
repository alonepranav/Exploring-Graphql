const Navbar: React.FC = () => {
    return (
        <nav className="bg-gray-800 py-4">
            <div className="flex justify-between items-center max-w-5xl mx-auto px-4">
                <div className="text-2xl font-bold text-white">MyApp</div>
                <ul className="flex list-none gap-8 m-0 p-0">
                    <li><a href="/">Home</a></li>
                    <li><a href="/add-products">Add Products</a></li> 
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;