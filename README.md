# Ex06 BMI Calculator
## Date: 02/12/2026

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM

### App.jsx

```

import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Calculator from './pages/Calculator';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/calculator" element={<Calculator />} />
    </Routes>
  );
}

export default App;


```

### App.css

```

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f0f4f8;
}

.home, .calculator {
  width: 400px;
  margin: 100px auto;
  padding: 30px;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

h1 {
  color: #2563eb;
}

p {
  color: #555;
  line-height: 1.6;
}

.input-group {
  margin: 20px 0;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  padding: 12px 20px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 15px;
}

button:hover {
  background: #1d4ed8;
}

.result {
  margin-top: 20px;
  padding: 15px;
  background: #e0f2fe;
  border-radius: 8px;
}

.back-button {
  background: #555;
  display: block;
  margin: 20px auto 0;
}

```

### main.jsx

```

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);


```
### Home.jsx

```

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


```
### Calculator.jsx

```

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Calculator() {

  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {

    if (weight <= 0 || height <= 0 || !weight || !height) {
      alert('Please enter valid weight and height');
      return;
    }

    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));

    if (result < 18.5) {
      setCategory('Underweight');
    }
    else if (result < 25) {
      setCategory('Normal weight');
    }
    else if (result < 30) {
      setCategory('Overweight');
    }
    else {
      setCategory('Obesity');
    }
  };

  return (
    <div className="calculator">

      <h1>BMI Calculator</h1>

      <div className="input-group">
        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <button onClick={calculateBMI}>
        Calculate BMI
      </button>

      {bmi !== null && (
        <div className="result">
          <h2>Your BMI: {bmi}</h2>
          <h3>Category: {category}</h3>
        </div>
      )}

      <Link to="/">
        <button className="back-button">Back to Home</button>
      </Link>

    </div>
  );
}

export default Calculator;


```
## OUTPUT

![alt text](image-1.png)

![alt text](image.png)


## RESULT
The program for creating BMI Calculator using React Router is executed successfully.