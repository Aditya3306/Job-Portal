import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  const [search, setSearch] = useState("");
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  useEffect(() => {
    if (!applicants?.applications) {
      setFilteredApplicants([]);
      return;
    }

    const filtered = applicants.applications.filter((item) => {
      const fullname = item?.applicant?.fullname?.toLowerCase() || "";
      const email = item?.applicant?.email?.toLowerCase() || "";
      const phone = item?.applicant?.phoneNumber?.toString() || "";
      const query = search.toLowerCase();
      return fullname.includes(query) || email.includes(query) || phone.includes(query);
    });

    setFilteredApplicants(filtered);
  }, [search, applicants]);

  const statusHandler = async (status, id) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status }
      );
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error updating status");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search by Name, Email, Contact..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-3 p-2 border rounded-md w-full"
      />

      <Table>
        <TableCaption>A list of your recent applied user</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>FullName</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredApplicants.length > 0 ? (
            filteredApplicants.map((item) => (
              <tr key={item._id}>
                <TableCell>{item?.applicant?.fullname}</TableCell>
                <TableCell>{item?.applicant?.email}</TableCell>
                <TableCell>{item?.applicant?.phoneNumber}</TableCell>
                <TableCell>
                  {item.applicant?.profile?.resume ? (
                    <span className="text-gray-600">
                      {item.applicant.profile.resumeOriginalName || "Resume"}
                    </span>
                  ) : (
                    <span>NA</span>
                  )}
                </TableCell>
                <TableCell>{item?.applicant?.createdAt?.split("T")[0]}</TableCell>
                <TableCell className="float-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent className="w-32">
                      {shortlistingStatus.map((status, index) => (
                        <div
                          key={index}
                          className="flex w-fit items-center my-2 cursor-pointer"
                          onClick={() => statusHandler(status, item?._id)}
                        >
                          <span>{status}</span>
                        </div>
                      ))}
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </tr>
            ))
          ) : (
            <tr>
              <TableCell colSpan={6} className="text-center">
                No applicants found.
              </TableCell>
            </tr>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;
