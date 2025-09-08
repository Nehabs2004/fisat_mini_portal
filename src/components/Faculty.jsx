import { useState } from "react";
import Fisat_header from "./Fisat_header";

const Faculty = () => {
  const [selected, setSelected] = useState("");
  const [facultyList, setFacultyList] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await fetch("/data/faculty_data.json");
      const data = await response.json();

      const departmentData = data[selected]; 
      setFacultyList(departmentData || []);
    } catch (error) {
      console.error("Error loading faculty data:", error);
    }
  };

  return (
    <div>
      <div className="container">
        <div className="row g-5">
          <div className="col-12">
            <h4>Select department</h4>
            <select
              className="form-select"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
            >
              <option value="">-- Choose --</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electrical and Electronics Engineering">Electrical and Electronics Engineering</option>
              <option value="Electronics And Communication">Electronics And Communication</option>
              <option value="Electronics And Instrumentation">Electronics And Instrumentation</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
            </select>

            {selected && (
              <p className="mt-3">
                ✅ You selected: <strong>{selected}</strong>
              </p>
            )}

            <button className="btn btn-primary w-50 mt-3" onClick={handleSearch}>
              Search
            </button>

            {/* Display results */}
            {facultyList.length > 0 && (
              <div className="mt-4">
                <h5>Faculty Members:</h5>

                
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mt-4">
  {facultyList.map((member, index) => (
    <div key={index} className="col">
      <div className="card h-100">
        {/* Optional: If you have an image, you can include it here */}
        {/* <img src={member.image} className="card-img-top" alt={member.name} /> */}

        <div className="card-body">
          <h5 className="card-title">{member.name}</h5>
          <p className="card-text">
            <strong>Position:</strong> {member.position} <br />
            <strong>Email:</strong> {member.email}
          </p>
        </div>
      </div>
    </div>
  ))}
</div>



              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faculty;
