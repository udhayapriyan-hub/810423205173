import { useEffect, useState } from "react";

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch("http://4.224.186.213/evaluation-service/notifications", {
      headers: {
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ1ZGhheWFwcml5YW51ZGhheWFwcml5YW5AZ21haWwuY29tIiwiZXhwIjoxNzgyMjg0ODM5LCJpYXQiOjE3ODIyODM5MzksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0N2FjZjUwNS0yOTU4LTRmYTAtODU3Yy0yNGQ1MTU4Zjk3YWUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJ1ZGhheWFwcml5YW4iLCJzdWIiOiI2MGExNjVjNC04NjAyLTQyYjMtYTJmYi0wZmExNmFjNjk5ZTMifSwiZW1haWwiOiJ1ZGhheWFwcml5YW51ZGhheWFwcml5YW5AZ21haWwuY29tIiwibmFtZSI6InVkaGF5YXByaXlhbiIsInJvbGxObyI6IjgxMDQyMzIwNTE3MyIsImFjY2Vzc0NvZGUiOiJRV0p1RmYiLCJjbGllbnRJRCI6IjYwYTE2NWM0LTg2MDItNDJiMy1hMmZiLTBmYTE2YWM2OTllMyIsImNsaWVudFNlY3JldCI6ImJQR1dxQ1ZYRHF1ZkJFTkoifQ.-xQS-XRp5kGlMen9H-3CpjjF31MA4Pbku-UQy8ED0b8"
      }
    })
      .then((res) => res.json())
      .then((data) => {
  console.log(data);

  const priority = {
    Placement: 3,
    Result: 2,
    Event: 1
  };
    
        const sorted = data.notifications.sort((a, b) => {
          if (priority[b.Type] !== priority[a.Type]) {
            return priority[b.Type] - priority[a.Type];
          }

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setNotifications(sorted.slice(0, 10));
      });
  }, []);

  return (
    <div>
      <h1>Top 10 Notifications</h1>

      {notifications.map((item) => (
        <div key={item.ID}>
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;