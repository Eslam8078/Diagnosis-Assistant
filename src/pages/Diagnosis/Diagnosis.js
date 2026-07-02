import React, { useState } from "react";
import "./Diagnosis.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const Diagnosis = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [language, setLanguage] = useState('en');
  
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  return (
    <div className="formdiagnosis">
      <div className="contai">
        <div className="row justify-content-center m-4">
          <div className="col-lg-4">
            <div className="card">
              <div className="card-body">
                <h1 className=" mb-4">{language === 'en' ? 'Diagnosis Form' : 'نموذج التشخيص'}</h1>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">{language === 'en' ? 'Name:' : 'الاسم:'}</label>
                    <input type="text" className="form-control" id="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="age" className="form-label">{language === 'en' ? 'Age:' : 'العمر:'}</label>
                    <input type="text" className="form-control" id="age" value={age} onChange={(e) => setAge(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="gender" className="form-label">{language === 'en' ? 'Gender:' : 'الجنس:'}</label>
                    <input type="text" className="form-control" id="gender" value={gender} onChange={(e) => setGender(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="symptoms" className="form-label">{language === 'en' ? 'Symptoms:' : 'الأعراض:'}</label>
                    <textarea className="form-control" id="symptoms" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} ></textarea>
                  </div>
                  <Link to={"/Results"} type="submit" className="btn btn-primary">
                    {language === 'en' ? 'Diagnosis' : 'تشخيص'}
                  </Link>
                </form>
                
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="language-switcher">
           {language === 'en' ? (
            <button className="btn btn-link" onClick={() => handleLanguageChange('ar')}>
              العربية
          </button>
            ) : (
            <button className="btn btn-link" onClick={() => handleLanguageChange('en')}>
               English
             </button>
           )}
          </div>
    </div>
  );
};

export default Diagnosis;