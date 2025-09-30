import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import ReactSlider from "react-slider";
import "react-datepicker/dist/react-datepicker.css";
import "bootstrap/dist/css/bootstrap.min.css";
import '../example/Dbutton.scss';

const PeriodPicker = () => {
  const initialStartDate = new Date("2024-11-01");
  const initialEndDate = new Date("2024-11-22");

  const [startDate, setStartDate] = useState(initialStartDate);
  const [endDate, setEndDate] = useState(initialEndDate);
  const [sliderValues, setSliderValues] = useState([20, 80]); // Slider values as percentages of the total range

  // Calculate the total range in milliseconds
  const dateRange = initialEndDate - initialStartDate;

  // Calculate the position of the slider values based on the startDate and endDate
  const calculateSliderValues = (startDate, endDate) => {
    const startOffset = startDate - initialStartDate;
    const endOffset = endDate - initialStartDate;
    return [
      (startOffset / dateRange) * 100,
      (endOffset / dateRange) * 100,
    ];
  };

  // Update the slider values when the dates change
  useEffect(() => {
    const newSliderValues = calculateSliderValues(startDate, endDate);
    setSliderValues(newSliderValues);
  }, [startDate, endDate]);

  // Update the start and end dates when the slider values change
  const handleSliderChange = (values) => {
    const newStartDate = new Date(initialStartDate.getTime() + (values[0] / 100) * dateRange);
    const newEndDate = new Date(initialStartDate.getTime() + (values[1] / 100) * dateRange);
    setStartDate(newStartDate);
    setEndDate(newEndDate);
  };

  return (
    <div className="container mt-4">
      <h5>Period 2</h5>
      <div className="d-flex align-items-center justify-content-between">
        {/* Start Date Picker */}
        <div>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            dateFormat="dd-MM-yyyy"
            className="form-control"
          />
        </div>

        {/* Slider */}
        <div className="mx-3" style={{ flexGrow: 1, position: "relative" }}>
          <ReactSlider
            className="horizontal-slider"
            thumbClassName="slider-thumb"
            trackClassName="slider-track"
            value={sliderValues}
            onChange={handleSliderChange}
            min={0}
            max={100}
            renderThumb={(props, state) => (
              <div
                {...props}
                className="rounded-circle bg-white border border-dark"
                style={{
                  width: "20px",
                  height: "20px",
                  position: "absolute",
                  top: "-8px", // Align thumbs above the track
                  left: state.index === 0 ? `${sliderValues[0]}%` : "auto", // Position first thumb based on slider value
                  right: state.index === 1 ? `${100 - sliderValues[1]}%` : "auto", // Position second thumb based on slider value
                }}
              >
                <span className="visually-hidden">Slider Thumb {state.index}</span>
              </div>
            )}
            renderTrack={(props, state) => (
              <div
                {...props}
                style={{
                  backgroundColor: "#ccc", // Track color
                  height: "3px", // Track height
                  borderRadius: "2px", // Track border radius
                  position: "relative",
                }}
              />
            )}
          />
        </div>

        {/* End Date Picker */}
        <div>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            dateFormat="dd-MM-yyyy"
            className="form-control"
          />
        </div>
      </div>
    </div>
  );
};

export default PeriodPicker;
