import { useState } from "react";
// import { generalInfo } from "./components";
import "./App.css";

function App() {
  const [firstName, setFirstName] = useState({
    name: "",
    submitState: false,
  });
  const handleFirstName = () => {
    if (event.target.className === "first") {
      const newFirstName = {
        ...firstName,
        submitState: !firstName.submitState,
      };
      setFirstName(newFirstName);
      return;
    }
    const newFirstName = { ...firstName, name: event.target.value };
    setFirstName(newFirstName);
  };

  const [lastName, setLastName] = useState({
    name: "",
    submitState: false,
  });
  const handleLastName = () => {
    if (event.target.className === "last") {
      const newLastName = {
        ...lastName,
        submitState: !lastName.submitState,
      };
      setLastName(newLastName);
      return;
    }
    const newLastName = { ...lastName, name: event.target.value };
    setLastName(newLastName);
  };

  const [emailAddress, setEmailAddress] = useState({
    email: "",
    submitState: false,
  });
  const handleEmailAddress = () => {
    if (event.target.className === "email") {
      const newEmailAddress = {
        ...emailAddress,
        submitState: !emailAddress.submitState,
      };
      setEmailAddress(newEmailAddress);
      return;
    }
    const newEmailAddress = { ...emailAddress, email: event.target.value };
    setEmailAddress(newEmailAddress);
  };

  const [phone, setPhone] = useState({
    number: "",
    submitState: false,
  });
  const handlePhone = () => {
    if (event.target.className === "phone") {
      const newPhone = {
        ...phone,
        submitState: !phone.submitState,
      };
      setPhone(newPhone);
      return;
    }
    const newPhone = { ...phone, number: event.target.value };
    setPhone(newPhone);
  };

  const [school, setSchool] = useState({
    school: "",
    submitState: false,
  });
  const handleSchool = () => {
    if (event.target.className === "school") {
      const newSchool = {
        ...school,
        submitState: !school.submitState,
      };
      setSchool(newSchool);
      return;
    }
    const newSchool = { ...school, school: event.target.value };
    setSchool(newSchool);
  };

  const [degree, setDegree] = useState({
    degree: "",
    submitState: false,
  });
  const handleDegree = () => {
    if (event.target.className === "degree") {
      const newDegree = {
        ...degree,
        submitState: !degree.submitState,
      };
      setDegree(newDegree);
      return;
    }
    const newDegree = { ...degree, degree: event.target.value };
    setDegree(newDegree);
  };

  const [date, setDate] = useState({
    date: "",
    submitState: false,
  });
  const handleDate = () => {
    if (event.target.className === "date") {
      const newDate = {
        ...date,
        submitState: !date.submitState,
      };
      setDate(newDate);
      return;
    }
    const newDate = { ...date, date: event.target.value };
    setDate(newDate);
  };

  const [job, setJob] = useState({
    job: "",
    submitState: false,
  });
  const handleJob = () => {
    if (event.target.className === "job") {
      const newJob = {
        ...job,
        submitState: !job.submitState,
      };
      setJob(newJob);
      return;
    }
    const newJob = { ...job, job: event.target.value };
    setJob(newJob);
  };

  const [title, setTitle] = useState({
    title: "",
    submitState: false,
  });
  const handleTitle = () => {
    if (event.target.className === "title") {
      const newTitle = {
        ...title,
        submitState: !title.submitState,
      };
      setTitle(newTitle);
      return;
    }
    const newTitle = { ...title, title: event.target.value };
    setTitle(newTitle);
  };

  const [workDate, setWorkDate] = useState({
    startDate: "",
    endDate: "",
    submitState: false,
  });
  const handleWorkDate = () => {
    if (event.target.className === "workDate") {
      const newWorkDate = {
        ...workDate,
        submitState: !workDate.submitState,
      };
      setWorkDate(newWorkDate);
      return;
    }
    if (event.target.className === "startDate") {
      const newWorkDate = {
        ...workDate,
        startDate: event.target.value,
      };
      setWorkDate(newWorkDate);
      return;
    }
    const newWorkDate = {
      ...workDate,
      endDate: event.target.value,
    };
    setWorkDate(newWorkDate);
  };

  const [respon, setRespon] = useState({
    respon: "",
    submitState: false,
  });
  const handleRespon = () => {
    if (event.target.className === "respon") {
      const newRespon = {
        ...respon,
        submitState: !respon.submitState,
      };
      setRespon(newRespon);
      return;
    }
    const newRespon = { ...respon, respon: event.target.value };
    setRespon(newRespon);
  };

  return (
    <div className="screen">
      <div className="general">
        <h1>General Information</h1>
        <h3>First Name: {firstName.name}</h3>
        {firstName.submitState === false && (
          <input
            type="text"
            value={firstName.name}
            onChange={(event) => {
              handleFirstName(firstName.name);
            }}
          />
        )}

        {firstName.submitState === false && (
          <button className="first" onClick={handleFirstName}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!firstName.submitState === false && (
          <button className="first" onClick={handleFirstName}>
            {" "}
            Edit First Name{" "}
          </button>
        )}

        <h3>Last Name: {lastName.name}</h3>
        {lastName.submitState === false && (
          <input
            type="text"
            value={lastName.name}
            onChange={(event) => {
              handleLastName(lastName.name);
            }}
          />
        )}
        {lastName.submitState === false && (
          <button className="last" onClick={handleLastName}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!lastName.submitState === false && (
          <button className="last" onClick={handleLastName}>
            {" "}
            Edit Last Name{" "}
          </button>
        )}

        <h3>Email Address: {emailAddress.email}</h3>
        {emailAddress.submitState === false && (
          <input
            type="text"
            value={emailAddress.email}
            onChange={(event) => {
              handleEmailAddress(emailAddress.email);
            }}
          />
        )}

        {emailAddress.submitState === false && (
          <button className="email" onClick={handleEmailAddress}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!emailAddress.submitState === false && (
          <button className="email" onClick={handleEmailAddress}>
            {" "}
            Edit Email Address{" "}
          </button>
        )}

        <h3>Phone Number: {phone.number}</h3>
        {phone.submitState === false && (
          <input
            type="text"
            value={phone.number}
            onChange={(event) => {
              handlePhone(phone.number);
            }}
          />
        )}

        {phone.submitState === false && (
          <button className="phone" onClick={handlePhone}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!phone.submitState === false && (
          <button className="phone" onClick={handlePhone}>
            {" "}
            Edit Phone Number{" "}
          </button>
        )}
      </div>
      <div className="education">
        <h1>Education</h1>
        <h3>Name of School: {school.school}</h3>
        {school.submitState === false && (
          <input
            type="text"
            value={school.school}
            onChange={(event) => {
              handleSchool(school.school);
            }}
          />
        )}

        {school.submitState === false && (
          <button className="school" onClick={handleSchool}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!school.submitState === false && (
          <button className="school" onClick={handleSchool}>
            {" "}
            Edit School Name{" "}
          </button>
        )}

        <h3>Name of Degree: {degree.degree}</h3>
        {degree.submitState === false && (
          <input
            type="text"
            value={degree.degree}
            onChange={(event) => {
              handleDegree(degree.degree);
            }}
          />
        )}

        {degree.submitState === false && (
          <button className="degree" onClick={handleDegree}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!degree.submitState === false && (
          <button className="degree" onClick={handleDegree}>
            {" "}
            Edit Degree Name{" "}
          </button>
        )}

        <h3>Date of Graduation: {date.date}</h3>
        {date.submitState === false && (
          <input
            type="text"
            value={date.date}
            onChange={(event) => {
              handleDate(date.date);
            }}
          />
        )}

        {date.submitState === false && (
          <button className="date" onClick={handleDate}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!date.submitState === false && (
          <button className="date" onClick={handleDate}>
            {" "}
            Edit Date{" "}
          </button>
        )}
      </div>
      <div className="work">
        <h1>Prior Work Experience</h1>
        <h3>Company Name: {job.job}</h3>
        {job.submitState === false && (
          <input
            type="text"
            value={job.job}
            onChange={(event) => {
              handleJob(job.job);
            }}
          />
        )}

        {job.submitState === false && (
          <button className="job" onClick={handleJob}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!job.submitState === false && (
          <button className="job" onClick={handleJob}>
            {" "}
            Edit Company Name{" "}
          </button>
        )}

        <h3>Job Title: {title.title}</h3>
        {title.submitState === false && (
          <input
            type="text"
            value={title.title}
            onChange={(event) => {
              handleTitle(title.title);
            }}
          />
        )}

        {title.submitState === false && (
          <button className="title" onClick={handleTitle}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!title.submitState === false && (
          <button className="title" onClick={handleTitle}>
            {" "}
            Edit Job Title{" "}
          </button>
        )}

        <div className="dates">
          <div>
            <h3>Start Date: {workDate.startDate}</h3>
            {workDate.submitState === false && (
              <input
                type="text"
                className="startDate"
                value={workDate.startDate}
                onChange={(event) => {
                  handleWorkDate(workDate.startDate);
                }}
              />
            )}
          </div>
          <div>
            <h3>End Date: {workDate.endDate}</h3>
            {workDate.submitState === false && (
              <input
                type="text"
                className="endDate"
                value={workDate.endDate}
                onChange={(event) => {
                  handleWorkDate(workDate.endDate);
                }}
              />
            )}
          </div>
        </div>

        {workDate.submitState === false && (
          <button className="workDate" onClick={handleWorkDate}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!workDate.submitState === false && (
          <button className="workDate" onClick={handleWorkDate}>
            {" "}
            Edit Dates{" "}
          </button>
        )}

        <h3>Job Responsibilities:</h3>
        <div>
          {respon.submitState === false && (
            <textarea
              className="responseField"
              value={respon.respon}
              onChange={(event) => {
                handleRespon(respon.respon);
              }}
            />
          )}

          {!respon.submitState === false && (
            <textarea
              readOnly={true}
              className="responseField"
              value={respon.respon}
              onChange={(event) => {
                handleRespon(respon.respon);
              }}
            />
          )}
        </div>

        {respon.submitState === false && (
          <button className="respon" onClick={handleRespon}>
            {" "}
            Submit{" "}
          </button>
        )}

        {!respon.submitState === false && (
          <button className="respon" onClick={handleRespon}>
            {" "}
            Edit Job Responsibilities{" "}
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
