import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [password, setpassword] = useState("");
  const [length, setlength] = useState(9);
  const [numAllowed, setnumAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass = "";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "$%#@~{}|_)(-&^!";

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, numAllowed, charAllowed, setpassword]);

  const copyPassword = useCallback(() => {
    passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => passwordGenerator(), [length, charAllowed, numAllowed, passwordGenerator])

  return (
    <div className="w-full max-w-md mx-auto  bg-gray-700 rounded-2xl my-7 px-4 py-2 text-center">
      <h1 className="text-2xl capitalize py-4">password generator</h1>
      <div className="flex shadow-lg rounded-lg overflow-hidden  mb-4">
        <input
          type="text"
          value={password}
          readOnly
          className="outline-none w-full py-1 px-3 bg-white text-blue-900 font-bold"
          placeholder="Password"
          ref={passwordRef}
        />
        <button
        onClick={copyPassword}
        className="bg-blue-700 px-3">copy</button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <input
            type="range"
            className="cursor-pointer"
            min={6}
            max={100}
            onChange={(e) => setlength(e.target.value)}
          />
          <label>Length:{length}</label>
        </div>

        <div className="flex items-center gap-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            onChange={() => setcharAllowed((prev) => !prev)}
          />
          <label>Characters</label>
        </div>

        <div className="flex items-center gap-1">
          <input
            type="checkbox"
            defaultChecked={numAllowed}
            onChange={() => setnumAllowed((prev) => !prev)}
          />
          <label>Numbers</label>
        </div>
      </div>
    </div>
  );
}

export default App;
