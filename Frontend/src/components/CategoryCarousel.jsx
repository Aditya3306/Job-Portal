import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className="my-12 sm:my-16 px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-10 text-gray-800">
                Explore by <span className="text-[#6A38C2]">Category</span>
            </h2>

            <Carousel className="w-full max-w-5xl mx-auto">
                <CarouselContent className="flex items-center">
                    {category.map((cat, index) => (
                        <CarouselItem
                            key={index}
                            className="basis-1/2 sm:basis-1/3 lg:basis-1/4 flex justify-center"
                        >
                            <Button
                                onClick={() => searchJobHandler(cat)}
                                variant="outline"
                                className="rounded-full px-5 py-3 text-sm sm:text-base font-medium 
                                           shadow-sm hover:shadow-lg
                                           transition-all duration-300 ease-in-out
                                           hover:scale-105"
                            >
                                {cat}
                            </Button>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Navigation Buttons with hover smoothness */}
                <CarouselPrevious className="hover:scale-110 transition-transform duration-300" />
                <CarouselNext className="hover:scale-110 transition-transform duration-300" />
            </Carousel>
        </section>
    )
}

export default CategoryCarousel;
