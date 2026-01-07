import './App.css'
import ReducerHook from './Hooks/ReducerHook';
import UserContext from './Hooks/UseContext/UserContext';
import Profile from './Hooks/UseContext/Profile';


function App() {
  const user = {
    id: 1,
    name: "Praven",
    role: "MERN STACK DEVELOPER",

  };
  return (
    <>
      <div>
        <ReducerHook />
        <UserContext.Provider value={user}>
          <Profile />
        </UserContext.Provider>
      </div>
    </>
  )
}

export default App;
