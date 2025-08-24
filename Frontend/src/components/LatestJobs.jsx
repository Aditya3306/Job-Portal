import React from 'react'
import LatestJobCards from './LatestJobCards'
import { useSelector } from 'react-redux'

const LatestJobs = () => {
  const { allJobs } = useSelector(store => store.job)

  return (
    <section className="max-w-7xl mx-auto my-12 sm:my-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
        <span className="text-[#6A38C2]">Latest &amp; Top </span> Job Openings
      </h1>

      <div
        className="mt-6 grid gap-4 sm:gap-6
                   grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
                   items-stretch"
      >
        {allJobs.length <= 0 ? (
          <span className="text-gray-500">No Job Available</span>
        ) : (
          allJobs?.slice(0, 6).map(job => (
            <div
              key={job._id}
              className="h-full flex flex-col rounded-xl 
                         shadow-sm hover:shadow-lg
                         transition-all duration-300 ease-in-out 
                         hover:scale-[1.02]"
            >
              <LatestJobCards job={job} className="flex flex-col flex-1 h-full" />
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default LatestJobs
