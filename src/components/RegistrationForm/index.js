import {useState} from 'react'

import './index.css'

const RegistrationForm = () => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  return (
    <div className="registration-container">
      <div className="registration-card">
        <h1 className="registration-heading">Registration</h1>

        <form className="registration-form">
          <div className="input-container">
            <label htmlFor="firstName" className="input-label">
              FIRST NAME
            </label>

            <input
              type="text"
              id="firstName"
              placeholder="First Name"
              className="input-field"
              value={firstName}
              onChange={event => setFirstName(event.target.value)}
            />
          </div>

          <div className="input-container">
            <label htmlFor="lastName" className="input-label">
              LAST NAME
            </label>

            <input
              type="text"
              id="lastName"
              placeholder="Last Name"
              className="input-field"
              value={lastName}
              onChange={event => setLastName(event.target.value)}
            />
          </div>

          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default RegistrationForm