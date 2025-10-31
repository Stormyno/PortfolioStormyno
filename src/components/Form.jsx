import React, { useState } from 'react';
import '../style/contact.css'


const Form = ({ onSubmit }) => {
  const [person, setPerson] = useState({
    name:'',
    email:'',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(person);
    setPerson((e)=>({
      ...e,
      [name]:value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className='form'>
      <label>Nom :</label>
      <input value={person.name} className='input' placeholder='name' /><br/>
      <label>Email :</label>
      <input value={person.email} className='input' /><br/>
      <button type="submit" className='bouton'>Envoyer</button>
    </form>
  );
};

export default Form;
