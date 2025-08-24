import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector(store => store.job)
  const [filterJobs, setFilterJobs] = useState(allJobs)

  useEffect(() => {
  if (searchedQuery) {
    const filteredJobs = allJobs.filter(job => {
      const jobSalary = Number(job.salary);

      // Check if searchedQuery is a salary range
      if (searchedQuery.includes('-')) {
        const [min, max] = searchedQuery.split('-').map(Number);
        return jobSalary >= min && jobSalary <= max;
      }

      // Else, normal text search
      return (
        job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchedQuery.toLowerCase())
      );
    });

    setFilterJobs(filteredJobs);
  } else {
    setFilterJobs(allJobs);
  }
}, [allJobs, searchedQuery]);




  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full mt-4 px-3 flex-1 flex flex-col md:flex-row gap-4">
        
        {/* Filter (sidebar on md+, top on mobile) */}
        <div className="w-full md:w-1/4 lg:w-1/5">
          <FilterCard />
        </div>

        {/* Jobs Section */}
        <div className="flex-1 overflow-y-auto pb-6 scroll-smooth">
          {filterJobs.length <= 0 ? (
            <p className="text-gray-500 text-center mt-10">No jobs found</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filterJobs.map(job => (
                <motion.div
                  key={job?._id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <Job job={job} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Jobs
