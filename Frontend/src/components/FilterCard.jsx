import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const fitlerData = [
  {
    fitlerType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    fitlerType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "FullStack Developer",
      "Data Scientist",
      "Graphic Designer",
    ],
  },
  {
    fitlerType: "Salary",
    array: [
      { label: "0-10 LPA", value: "0-10" },
      { label: "10-20 LPA", value: "10-20" },
      { label: "20-30 LPA", value: "20-30" },
    ],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();
  const changeHandler = (value) => setSelectedValue(value);

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue]);

  return (
    <div className="w-full bg-white p-4 rounded-md shadow-md max-h-[90vh] overflow-y-auto sm:p-3">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="my-3" />
      <RadioGroup
        value={selectedValue}
        onValueChange={changeHandler}
        className="space-y-4"
      >
        {fitlerData.map((data, index) => (
          <div key={index} className="space-y-2">
            <h1 className="font-semibold text-base">{data.fitlerType}</h1>
            {data.array.map((item, idx) => {
              const itemId = `id${index}-${idx}`;
              const value = typeof item === "string" ? item : item.value; // value for RadioGroup
              const label = typeof item === "string" ? item : item.label; // label to display
              return (
                <div key={itemId} className="flex items-center gap-2">
                  <RadioGroupItem value={value} id={itemId} />
                  <Label htmlFor={itemId} className="text-sm sm:text-base">
                    {label}
                  </Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
