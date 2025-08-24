import React from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = ({ job }) => {
  const navigate = useNavigate();

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 60 * 60 * 24)); // fix: proper days calc
  };

  return (
    <div className="flex flex-col justify-between p-4 sm:p-5 min-h-[300px] rounded-xl shadow-md bg-white border border-gray-200 transition-all duration-300 hover:shadow-2xl w-full h-full">
      
      {/* Top */}
      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs sm:text-sm text-gray-500">
            {daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}
          </p>
        </div>

        {/* Company Info */}
        <div className="flex items-center gap-3 my-4 flex-wrap">
          <div className="w-12 h-12 flex items-center justify-center rounded-full border bg-gray-50">
            <Avatar className="w-10 h-10">
              <AvatarImage src={job?.company?.logo} />
            </Avatar>
          </div>
          <div className="min-w-0">
            <h1 className="font-medium text-base sm:text-lg truncate">{job?.company?.name}</h1>
            <p className="text-xs sm:text-sm text-gray-500">India</p>
          </div>
        </div>

        {/* Job Title + Desc */}
        <h1 className="font-bold text-base sm:text-lg mb-1">{job?.title}</h1>
        <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 sm:line-clamp-3">{job?.description}</p>

        {/* Badges */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          <Badge className="text-blue-700 font-bold whitespace-nowrap" variant="ghost">{job?.position} Positions</Badge>
          <Badge className="text-[#F83002] font-bold whitespace-nowrap" variant="ghost">{job?.jobType}</Badge>
          <Badge className="text-[#7209b7] font-bold whitespace-nowrap" variant="ghost">{job?.salary} LPA</Badge>
        </div>
      </div>

      {/* Button */}
      <div className="mt-5">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          className="w-full bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:from-purple-500 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
        >
          View Details
        </Button>
      </div>
    </div>
  )
}

export default Job
