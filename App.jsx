import "./App.css";

import Footer from "./components/Footer"
import NavigationBar from "./components/NavigationBar"
import RegistrationForm from "./components/RegistrationForm"
import StyledButtons from "./components/StyledButtons"


function App() {
  return (
  <div className="container">

  <NavigationBar />

  <RegistrationForm  />

  <StyledButtons

  />

  <Footer/>

    </div>
  );

}

export default App;