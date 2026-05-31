import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './addemp.css';
export default function AddEmployee() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    Fname: '',
    Lname: '',
    Email: '',
    Password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
  };
  const validate = () => {
    const newErrors = {};
    if (!formData.Fname.trim()) newErrors.Fname = 'First name is required';
    if (!formData.Lname.trim()) newErrors.Lname = 'Last name is required';
    if (!formData.Email.trim()) {
      newErrors.Email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.Email)) {
      newErrors.Email = 'Email is invalid';
    }
    if (!formData.Password) {
      newErrors.Password = 'Password is required';
    } else if (formData.Password.length < 6) {
      newErrors.Password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    // ✅ Payload matches backend field names exactly
    const payload = {
      FName: formData.Fname,
      LName: formData.Lname,
      email: formData.Email,
      password: formData.Password
    };

    try {
      const response = await fetch('http://localhost:4000/add-employee', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();  // ✅ Now backend returns JSON

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Something went wrong');
      }

      alert(data.message || 'Employee added successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error adding employee:', error);
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="addemp-container">
      <div className="addemp-card">
        <h2>Add New Employee</h2>
        <form onSubmit={handleSubmit} className="addemp-form">
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="Fname"
              value={formData.Fname}
              onChange={handleChange}
              className={errors.Fname ? 'error-input' : ''}
            />
            {errors.Fname && <span className="error-msg">{errors.Fname}</span>}
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="Lname"
              value={formData.Lname}
              onChange={handleChange}
              className={errors.Lname ? 'error-input' : ''}
            />
            {errors.Lname && <span className="error-msg">{errors.Lname}</span>}
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              className={errors.Email ? 'error-input' : ''}
            />
            {errors.Email && <span className="error-msg">{errors.Email}</span>}
          </div>

          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              className={errors.Password ? 'error-input' : ''}
            />
            {errors.Password && <span className="error-msg">{errors.Password}</span>}
          </div>

          {submitError && <div className="error-msg submit-error">{submitError}</div>}

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}