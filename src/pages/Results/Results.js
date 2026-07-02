import React from "react";
import './Results.css';

const Results = ({ name, age, gender, symptoms, diagnosisResult}) => {

  return (
    <div className="Resultsform">
       <div className="contai">
      <h1 className="result text-center mb-4">Diagnosis Results</h1>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Gender: {gender}</p>
      <p>Symptoms: {symptoms}</p>
      <p>Diagnosis Result: {diagnosisResult}</p>
    </div>
    </div>
   
  );
}

export default Results;