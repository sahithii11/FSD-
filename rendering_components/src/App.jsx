import Header from "./components/Header.jsx";
import Student from "./components/Student.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    return (
        <div>
            <Header />
            <Student name="Ravi" age={25} />
            <Student name="Sita" age={22} />
            <Footer />
        </div>
    );
}

export default App;