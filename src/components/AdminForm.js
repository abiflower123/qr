import { useState } from 'react';

export default function AdminForm() {
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://192.168.1.14:5000';
  
  const [formData, setFormData] = useState({
    studentName: '',
    registrationNumber: '',
    collegeName: '',
    department: '',
    year: '3rd Year',
    dateOfBirth: '',
    gender: 'Male',
    address: '',
    phoneNumber: '',
    email: '',
    internshipDomain: 'Full Stack Development (MERN)',
    internshipDuration: '',
  });
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Phone number validation
    if (!/^[6-9]\d{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be 10 digits starting with 6-9';
    }

    // Email validation
    // eslint-disable-next-line no-useless-escape
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Address length validation
    if (formData.address.length < 10) {
      newErrors.address = 'Address must be at least 10 characters';
    }

    // Date of birth validation (age between 16-50)
    const birthDate = new Date(formData.dateOfBirth);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    if (age < 16 || age > 50) {
      newErrors.dateOfBirth = 'Age must be between 16 and 50 years';
    }

    // Internship Duration - just check if it's not empty
    if (!formData.internshipDuration || formData.internshipDuration.trim().length < 2) {
      newErrors.internshipDuration = 'Please enter internship duration (e.g., "3 months", "6 weeks", "45 days")';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      
      // Scroll to first error
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.querySelector(`[name="${firstErrorField}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
      }
      
      alert('❌ Please correct the highlighted errors in the form before submitting.');
      return;
    }

    setLoading(true);
    setErrors({});
    setResponse(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors && Array.isArray(data.errors)) {
          // Handle validation errors from backend
          const backendErrors = {};
          data.errors.forEach(err => {
            backendErrors[err.field] = err.message;
          });
          setErrors(backendErrors);
          
          // Scroll to first error
          const firstErrorField = Object.keys(backendErrors)[0];
          const element = document.querySelector(`[name="${firstErrorField}"]`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            element.focus();
          }
          
          alert('❌ Validation failed. Please check the highlighted fields:\n\n' + 
                data.errors.map(e => `• ${e.message}`).join('\n'));
        } else if (data.field) {
          // Handle duplicate field error
          setErrors({ [data.field]: data.message });
          alert('❌ ' + data.message);
        } else {
          alert('❌ ' + (data.message || 'Failed to register student'));
        }
        return;
      }

      setResponse(data);
      alert('✅ Student registered successfully!\n\nStudent ID: ' + data.data.studentId);
      
      // Scroll to top to show QR code
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Reset form
      setFormData({
        studentName: '',
        registrationNumber: '',
        collegeName: '',
        department: '',
        year: '3rd Year',
        dateOfBirth: '',
        gender: 'Male',
        address: '',
        phoneNumber: '',
        email: '',
        internshipDomain: 'Full Stack Development (MERN)',
        internshipDuration: '',
      });
    } catch (err) {
      console.error('Network error:', err);
      alert('❌ Network error: Unable to connect to server. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (fieldName) => {
    const baseClass = "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    return errors[fieldName] 
      ? `${baseClass} border-red-500 bg-red-50` 
      : `${baseClass} border-gray-300`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Student Registration Portal
          </h1>
          <p className="text-gray-600">Internship Certificate System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Student Name *
              </label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                required
                className={getInputClass('studentName')}
                placeholder="Enter full name"
              />
              {errors.studentName && (
                <p className="text-red-600 text-sm mt-1">⚠️ {errors.studentName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Registration Number *
              </label>
              <input
                type="text"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                required
                className={getInputClass('registrationNumber')}
                placeholder="e.g., 21BCS001"
              />
              {errors.registrationNumber && (
                <p className="text-red-600 text-sm mt-1">⚠️ {errors.registrationNumber}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              College Name *
            </label>
            <input
              type="text"
              name="collegeName"
              value={formData.collegeName}
              onChange={handleChange}
              required
              className={getInputClass('collegeName')}
              placeholder="Enter college name"
            />
            {errors.collegeName && (
              <p className="text-red-600 text-sm mt-1">⚠️ {errors.collegeName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Department *
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                className={getInputClass('department')}
                placeholder="e.g., Computer Science"
              />
              {errors.department && (
                <p className="text-red-600 text-sm mt-1">⚠️ {errors.department}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Year *
              </label>
              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
                className={getInputClass('year')}
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
                <option>Final Year</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Date of Birth * (Age: 16-50)
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                className={getInputClass('dateOfBirth')}
              />
              {errors.dateOfBirth && (
                <p className="text-red-600 text-sm mt-1">⚠️ {errors.dateOfBirth}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Gender *
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className={getInputClass('gender')}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Address * (Min 10 characters)
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="2"
              className={getInputClass('address')}
              placeholder="Enter complete address"
            />
            {errors.address && (
              <p className="text-red-600 text-sm mt-1">⚠️ {errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number * (10 digits, starts with 6-9)
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                pattern="[6-9][0-9]{9}"
                className={getInputClass('phoneNumber')}
                placeholder="9876543210"
              />
              {errors.phoneNumber && (
                <p className="text-red-600 text-sm mt-1">⚠️ {errors.phoneNumber}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email ID *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={getInputClass('email')}
                placeholder="student@example.com"
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">⚠️ {errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Internship Domain *
            </label>
            <select
              name="internshipDomain"
              value={formData.internshipDomain}
              onChange={handleChange}
              required
              className={getInputClass('internshipDomain')}
            >
              <option>Full Stack Development (MERN)</option>
              <option>Full Stack Development (Java)</option>
              <option>Full Stack Web Development (Python)</option>
              <option>AI / ML</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Internship Duration *
            </label>
            <input
              type="text"
              name="internshipDuration"
              value={formData.internshipDuration}
              onChange={handleChange}
              required
              className={getInputClass('internshipDuration')}
              placeholder="e.g., 3 months, 6 weeks, 45 days, 1 year"
            />
            {errors.internshipDuration && (
              <p className="text-red-600 text-sm mt-1">⚠️ {errors.internshipDuration}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              💡 You can enter any duration format (e.g., "3 months", "6 weeks", "45 days", "1 year")
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Registering...' : 'Register Student'}
          </button>
        </form>

        {response && (
          <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="text-xl font-bold text-green-800 mb-4">
              ✅ Student Registered Successfully!
            </h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Student ID:</strong> {response.data.studentId}</p>
              <p><strong>Name:</strong> {response.data.studentName}</p>
              <p><strong>Registration No:</strong> {response.data.registrationNumber}</p>
              <p><strong>Verification URL:</strong></p>
              <code className="block bg-gray-100 p-2 rounded text-sm break-all">
                {response.data.verificationUrl}
              </code>
            </div>
            
            {response.data.qrCodeUrl && (
              <div className="mt-4">
                <p className="font-semibold mb-2">QR Code:</p>
                <img 
                  src={response.data.qrCodeUrl} 
                  alt="QR Code" 
                  className="w-48 h-48 border-2 border-gray-300 rounded"
                />
                <a
                
                  href={response.data.qrCodeUrl}
                  download={`student-${response.data.studentId}-qr.png`}
                  className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Download QR Code
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}