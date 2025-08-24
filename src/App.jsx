import React, { useState } from "react";
import Button from "@mui/material/Button";
import { Box, Grid, Card, CardContent, Typography } from "@mui/material";

// Test data - Do not modify
const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
  { id: 4, name: "Diana" },
  { id: 5, name: "Edward" },
];

function App() {
  // Your code here
  const [seatAssignments, setSeatAssignments] = useState(Array(5).fill(null));

  return (
    <div>
      <h1>Classroom Seat Allocator</h1>
      <div>
        <Grid container spacing={2} mb={3}>
          <Grid item xs={4}>
            <Card sx={{ bgcolor: "#f0f6ff" }}>
              <CardContent>
                <Typography color="textSecondary">Total Seats</Typography>
                <Typography variant="h5">{seatAssignments.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={4}>
            <Card sx={{ bgcolor: "red" }}>
              <CardContent>
                <Typography color="textSecondary">Assigned</Typography>
                <Typography variant="h5">
                  {seatAssignments.filter((s) => s !== null).length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={4}>
            <Card sx={{ bgcolor: "#1e9e6fff" }}>
              <CardContent>
                <Typography color="textSecondary">
                  Available Students
                </Typography>
                <Typography variant="h5">
                  {students.length -
                    seatAssignments.filter((s) => s !== null).length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>

      {seatAssignments.map((assignment, index) => (
        <div key={index}>
          <h3>
            Seat {index + 1}:{" "}
            {seatAssignments[index]
              ? students.find((s) => s.id === seatAssignments[index]).name
              : "(empty)"}
          </h3>
          <select
            value={seatAssignments[index] || ""}
            onChange={(e) => {
              const value = e.target.value ? parseInt(e.target.value) : null;
              // 如果这个学生已经被分配了，就不允许再分配
              if (value && seatAssignments.includes(value)) {
                alert("This student has been assigned another seat.");
                return;
              }
              const newAssignments = [...seatAssignments];
              newAssignments[index] = e.target.value
                ? parseInt(e.target.value)
                : null;
              setSeatAssignments(newAssignments);
            }}
          >
            <option value="">Choose student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
        </div>
      ))}
      <Button
        variant="contained"
        color="success"
        onClick={() => setSeatAssignments(Array(5).fill(null))}
      >
        Reset All
      </Button>
    </div>
  );
}

export default App;
