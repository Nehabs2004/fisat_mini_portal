import React, { useState } from 'react';
import Fisat_header from './Fisat_header';

const Previous = () => {
  const [scheme, setScheme] = useState('');
  const [semester, setSemester] = useState('');
  const [type, setType] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (scheme && semester && type) {
      try {
        const response = await fetch('/data/qp_data.json');
        const data = await response.json();

        const filtered = data[scheme]?.[semester]?.filter(item => item.type === type) || [];
        setResults(filtered);
      } catch (error) {
        console.error('Error loading JSON:', error);
        setResults([]);
      }
    } else {
      setResults([]);
    }
  };

  return (
    <div>
     
      <div className="container">
        <div className="row g-5">
          <div className="col-12">
            <div className="row g-5">

              {/* Scheme Select */}
              <div className="col-12 col-sm-6">
                <h5>Select Scheme</h5>
                <select className="form-select" value={scheme} onChange={(e) => setScheme(e.target.value)}>
                  <option value="">-- Choose --</option>
                  <option value="2015">2015</option>
                  <option value="2019">2019</option>
                  <option value="2024">2024</option>
                </select>
              </div>

              {/* Semester Select */}
              <div className="col-12 col-sm-6">
                <h5>Select Semester</h5>
                <select className="form-select" value={semester} onChange={(e) => setSemester(e.target.value)}>
                  <option value="">-- Choose --</option>
                  {["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"].map(sem => (
                    <option key={sem} value={sem}>{sem}</option>
                  ))}
                </select>
              </div>

              {/* Type Select */}
              <div className="col-12 col-sm-6">
                <h5>Select Question Paper</h5>
                <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">-- Choose --</option>
                  <option value="Previous University Question Paper">Previous University Question Paper</option>
                  <option value="Previous Series Question Paper">Previous Series Question Paper</option>
                </select>
              </div>

              {/* Search Button */}
              <div className="col-12 text-right">
                <button className="btn btn-primary w-50" onClick={handleSearch}>Search</button>
              </div>

              {/* Results */}
              <div className="col-12 mt-4">
                {results.length > 0 ? (
                  <ul className="list-group">
                    {results.map((item, index) => (
                      <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                        {item.subject}
                        <a className="btn btn-sm btn-outline-primary" href={item.url} target="_blank" rel="noopener noreferrer">
                          View
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No results found. Please select all options and click search.</p>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Previous;
