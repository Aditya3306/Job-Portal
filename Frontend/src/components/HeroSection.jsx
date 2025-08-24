import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className="text-center px-4 sm:px-6 lg:px-8 py-10 sm:py-16 bg-gradient-to-b from-purple-50 via-white to-purple-50 transition-all duration-500">
            <div className="flex flex-col gap-6 sm:gap-8 max-w-4xl mx-auto">
                
                {/* Top Tagline */}
                <span className="mx-auto px-4 py-2 rounded-full bg-purple-100 text-[#F83002] font-medium shadow-sm hover:shadow-md transition duration-300">
                    No. 1 Job Hunt Website
                </span>

                {/* Heading */}
                <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight transition-all duration-500">
                    Search, Apply & <br /> Get Your 
                    <span className="text-[#6A38C2]"> Dream Jobs</span>
                </h1>

                {/* Subtext */}
                <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-2 transition-all duration-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid aspernatur temporibus nihil tempora dolor!
                </p>

                {/* Search Bar */}
                <div className="flex w-full sm:w-[80%] lg:w-[60%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-3 sm:gap-4 mx-auto bg-white hover:shadow-xl transition duration-500 ease-in-out">
                    <input
                        type="text"
                        placeholder="Find your dream jobs"
                        onChange={(e) => setQuery(e.target.value)}
                        className="outline-none border-none w-full px-2 py-1  rounded-l-full text-sm sm:text-base"
                    />
                    <Button 
                        onClick={searchJobHandler} 
                        className="rounded-r-full bg-[#6A38C2] hover:bg-[#5a2fa8] transition duration-300 px-4 sm:px-6"
                    >
                        <Search className="h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
