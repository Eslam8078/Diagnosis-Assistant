import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Contact = () => {
  const [language, setLanguage] = useState('en');
  
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  return (
    <div className="container py-4">
      <h1>{language === 'en' ? 'Contact Us' : 'اتصل بنا'}</h1>
      <p>{language === 'en' ? 'If you have any questions or comments, please fill out the form below and we\'ll get back to you as soon as possible!' : 'إذا كان لديك أي أسئلة أو تعليقات، يرجى ملء النموذج أدناه وسنقوم بالرد عليك في أقرب وقت ممكن!'}</p>
      <form>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">{language === 'en' ? 'Name' : 'الاسم'}</label>
          <input type="text" className="form-control" id="name" />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">{language === 'en' ? 'Email' : 'البريد الإلكتروني'}</label>
          <input type="email" className="form-control" id="email" />
        </div>
        <div className="mb-3">
          <label htmlFor="message" className="form-label">{language === 'en' ? 'Message' : 'الرسالة'}</label>
          <textarea className="form-control" id="message" rows="5"></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          {language === 'en' ? 'Submit' : 'إرسال'}
        </button>
      </form>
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

export default Contact;