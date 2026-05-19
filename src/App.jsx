
import './App.css'


import Header from './components/Header'

import About from './components/About'
import Footer from './components/Footer';

function App() {

  const name = "მარიამ";
  const surname = "შაორშაძე"
  const age = 23;
  const hobby = "ხატვა";
  const favoriteColor = "მწვანე";
  const isStudent = true;

 
  return (

    <div className='h-screen flex flex-col justify-between items-center p-10 bg-gray-950 text-teal-800'>
      <Header name = {name} surname={surname}/>

      <About 
        age = {age} hobby = {hobby} favoriteColor = {favoriteColor} isStudent = {isStudent}
      />

      <Footer/>



    </div>
    
  )
}

export default App
