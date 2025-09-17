import { useRef } from "react";

const Addmovie = () => {
  const nameRef = useRef();
  const ratingRef = useRef();
  const validationRef = useRef();
  const handleOnSubmit = () => {
    console.log(nameRef.current.value, ratingRef.current.value);
    if (nameRef.current.value.length < 3) {
      nameRef.current.style.border = "1px solid red";
      validationRef.current.innerText = "Enter min 3 char";
      validationRef.current.style.fontSize = "15px";
      validationRef.current.style.color = "red";
    }
  };
  return (
    <div className="add-movie">
      <h1>ADD MOVIE</h1>
      <div>
        <input ref={nameRef} placeholder="Enter movie name" />
        <input type="number" ref={ratingRef} placeholder="Enter rating" />
      </div>
      <button onClick={handleOnSubmit}>submit</button>
      <div ref={validationRef}></div>
    </div>
  );
};

export default Addmovie;
