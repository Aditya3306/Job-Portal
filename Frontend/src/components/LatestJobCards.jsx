import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate()
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-5 rounded-md shadow-md bg-white border border-gray-100 cursor-pointer
                 flex flex-col h-full transition-all duration-300 ease-in-out
                 hover:shadow-lg hover:scale-[1.02] "
    >
      <div>
        <h1 className="font-medium text-lg sm:text-xl">{job?.company?.name}</h1>
        <p className="text-xs sm:text-sm text-gray-500">India</p>
      </div>
      <div className="mt-2 flex-1">
        <h1 className="font-bold text-base sm:text-lg my-1">{job?.title}</h1>
        <p className="text-xs sm:text-sm text-gray-600 line-clamp-3">
          {job?.description}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <Badge className="text-blue-700 font-bold" variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className="text-[#F83002] font-bold" variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className="text-[#7209b7] font-bold" variant="ghost">
          {job?.salary}LPA
        </Badge>
      </div>
    </div>
  )
}

export default LatestJobCards
