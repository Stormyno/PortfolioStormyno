import '../style/contact.css';
import { useState } from 'react';
function FormStatique({onSubmit}){
    const [Person,setPerson]=useState({
        name:'',
        email:'',
    });
    const handleSubmit=(e)=>{
        e.preventDefault();
        onSubmit(Person);
         if (!Person.name || !Person.email) {
           alert("Veuillez remplir tous les champs !");
           return;
         }
        setPerson({
            name:'',
            email:'',
        });
    }
    return (
      <>
        <div>
          <form onSubmit={handleSubmit}>
            <h2 className="text-3xl text-red-600">Contactez-nous</h2>
            <input
              className="w-full h-14 pl-4 text-red text-xl my-4 mx-auto rounded-2xl border-2 border-red-700"
              name='name'
              value={Person.name}
              onChange={(e) =>
                setPerson({...Person, [e.target.name]: e.target.value })
              }
              type="text"
              placeholder="your name"
            />
            <br />
            <input
              className="w-full h-14 pl-4 text-red text-xl my-4 mx-auto rounded-2xl border-2 border-red-700"
              name='email'
              type="email"
              placeholder="your email"
              value={Person.email}
              onChange={(e) =>
                setPerson({...Person, [e.target.name]: e.target.value })
              }
            />
            <br />
            <input
              className="w-full h-14 pl-4 text-red text-xl my-4 mx-auto rounded-2xl border-2 border-red-700 "
              type="password"
              placeholder="your password"
            />
            <br />
            <button
              type="submit"
              className="w-full h-14 bg-red-600 text-xl text-white mx-auto cursor-pointer hover:bg-green-400"
            >
              submit
            </button>
          </form>
        </div>
      </>
    );
}
export default FormStatique;