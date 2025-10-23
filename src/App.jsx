import { useEffect, useState } from "react";

function App() {
  const [color, setColor] = useState("black");

  useEffect(() => {
    const time = setTimeout(() => { 
      setColor("pink");
    }, 3000);
    
    return () => clearTimeout(time);
  }, []);
  
  return (
    <div>
      <div
      style={{
        backgroundColor: color,
        paddingTop: 20,
        width: 400,
        height: 80,
        margin:"auto"
      }}
      />  
    </div>
  );
}

export default App;