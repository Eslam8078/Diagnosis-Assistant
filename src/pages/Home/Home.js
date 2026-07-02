import React, { useState } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import image from '../../assets/images/banner.jpg';

function Home() {
  const [language, setLanguage] = useState('en');
  
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };
  
  return (
    <div>
      <section id="banner">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h1>{language === 'en' ? 'Diagnosis Assistant AI' : 'مساعد تشخيص الأمراض الذكي'}</h1>
              <p>{language === 'en' ? 'Get a quick and accurate diagnosis with our AI-powered tool.' : 'احصل على تشخيص سريع ودقيق باستخدام أداة التشخيص الذكية التي نقدمها.'}</p>
              <Link to={"/Diagnosis"} className="btn btn-primary p-3">{language === 'en' ? 'Get Started' : 'ابدأ الآن'}</Link>
            </div>
            <div className="col-md-6">
              <img src={image} alt='nnnn'/>
            </div>
          </div>
        </div>
      </section>

      <section id="features">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div className="feature">
                <i className="fas fa-search"></i>
                <h3>{language === 'en' ? 'Quick Diagnosis' : 'تشخيص سريع'}</h3>
                <p>{language === 'en' ? 'Get a diagnosis for your symptoms in minutes.' : 'احصل على تشخيص لأعراضك في دقائق.'}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature">
                <i className="fas fa-file-medical"></i>
                <h3>{language === 'en' ? 'Accurate Results' : 'نتائج دقيقة'}</h3>
                <p>{language === 'en' ? 'Our AI-powered tool provides accurate results.' : 'توفر أداتنا الذكية نتائج دقيقة.'}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature">
                <i className="fas fa-user-md"></i>
                <h3>{language === 'en' ? 'Expert Advice' : 'نصيحة خبير'}</h3>
                <p>{language === 'en' ? 'Get advice from medical professionals.' : 'احصل على نصيحة من المتخصصين الطبيين.'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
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
}

export default Home;
















  