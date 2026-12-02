
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <h1>Welcome to BMI Calculator</h1>

      <p>
        Check your Body Mass Index (BMI)
        and understand your weight category.
      </p>

      <Link to="/calculator">
        <button>Start Calculator</button>
      </Link>
    </div>
  );
}

export default Home;
