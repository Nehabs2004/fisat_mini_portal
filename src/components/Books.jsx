import React, { useState } from 'react';

const Books = () => {
  const [selectedScheme, setSelectedScheme] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [bookList, setBookList] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await fetch("/data/book_data.json"); // Make sure this path is correct
      const data = await response.json();

      const filteredBooks = data[selectedScheme]?.[selectedSemester] || [];
      setBookList(filteredBooks);
    } catch (error) {
      console.error("Error loading book data:", error);
    }
  };

  return (
    <div className="container">
      <div className="row g-3">
        {/* Scheme Dropdown */}
        <div className="col-12 col-sm-6">
          <h5>Select Scheme</h5>
          <select
            className="form-select"
            value={selectedScheme}
            onChange={(e) => setSelectedScheme(e.target.value)}
          >
            <option value="">-- Choose --</option>
            {/* <option value="2015">2015</option> */}
            <option value="2019">2019</option>
            <option value="2024">2024</option>
          </select>
        </div>

        {/* Semester Dropdown */}
        <div className="col-12 col-sm-6">
          <h5>Select Semester</h5>
          <select
            className="form-select"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <option value="">-- Choose --</option>
            <option value="S1">S1</option>
            <option value="S2">S2</option>
            <option value="S3">S3</option>
            <option value="S4">S4</option>
            <option value="S5">S5</option>
            <option value="S6">S6</option>
            <option value="S7">S7</option>
            <option value="S8">S8</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="col-12 text-center">
          <button className="btn btn-primary w-50" onClick={handleSearch}>
            Search
          </button>
        </div>

        {/* Book List Display */}
        {bookList.length > 0 && (
          <div className="col-12 mt-4">
            <h5>📚 Book List:</h5>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {bookList.map((book, index) => (
                <div className="col" key={index}>
                  <div className="card h-100">
                    <div className="card-body">
                      <h5 className="card-title">{book.title}</h5>
                      <p className="card-text">
                        <strong>Reference:</strong> {book.reference} <br />
                        <strong>Branch:</strong> {book.branch}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No books fallback */}
        {bookList.length === 0 && selectedScheme && selectedSemester && (
          <div className="col-12 mt-3 text-danger">
            No books found for Scheme <strong>{selectedScheme}</strong> and Semester <strong>{selectedSemester}</strong>.
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;
