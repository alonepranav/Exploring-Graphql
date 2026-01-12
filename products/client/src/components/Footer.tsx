export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-6xl mx-auto px-4">
                <div className="border-t border-gray-700 pt-8 flex justify-between items-center text-gray-400">
                    <p>&copy; 2024 Your Company. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white">Twitter</a>
                        <a href="#" className="hover:text-white">LinkedIn</a>
                        <a href="#" className="hover:text-white">GitHub</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};