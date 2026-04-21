import { useState } from "react";
function User(){
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    validate(name, value);
  };

  // Validation function
  const validate = (name, value) => {
    let errorMsg = "";

    if (name === "name") {
      if (!value.trim()) errorMsg = "Name is required";
    }

    if (name === "email") {
      if (!value) {
        errorMsg = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        errorMsg = "Invalid email format";
      }
    }

    if (name === "password") {
      if (!value) {
        errorMsg = "Password is required";
      } else if (value.length < 6) {
        errorMsg = "Password must be at least 6 characters";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg
    }));
  };

  const isFormValid = () => {
    return (
      formData.name &&
      formData.email &&
      formData.password &&
      Object.values(errors).every((err) => err === "")
    );
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="container mt-5" style={{width:"350px"}}>
      <h2 className="text-center mb-4">Registration Form</h2>

      {submitted && (
        <div className="alert alert-success">
          Form submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
       
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && (
            <small className="text-danger">{errors.name}</small>
          )}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="text"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <small className="text-danger">{errors.password}</small>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isFormValid()}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
export default User;