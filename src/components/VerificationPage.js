import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function VerificationPage() {
  const { studentId: urlStudentId } = useParams();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [studentId, setStudentId] = useState(urlStudentId || '');

  useEffect(() => {
    if (urlStudentId) {
      fetchStudentData(urlStudentId);
    }
  }, [urlStudentId]);

  const fetchStudentData = async (id) => {
    setLoading(true);
    setError(null);
    setStudentData(null);

    try {
      const res = await fetch(`http://localhost:5000/api/students/${id}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Certificate not found');
      }

      if (!data.verified) {
        throw new Error('Invalid or Unverified Certificate');
      }

      setStudentData(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (studentId.trim()) {
      fetchStudentData(studentId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Certificate Verification System
          </h1>
          <p className="text-gray-600">S Mark Solutions - Internship Program</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex gap-4">
            <input
              type="number"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter Student ID (e.g., 1)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch();
              }}
            />
            <button
              onClick={handleSearch}
              disabled={loading || !studentId.trim()}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            💡 Scan the QR code on your certificate or enter the Student ID manually
          </p>
        </div>

        {loading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Verifying certificate...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center border-4 border-red-500">
            <div className="text-red-500 text-6xl mb-4">❌</div>
            <h2 className="text-3xl font-bold text-red-700 mb-2">Verification Failed</h2>
            <p className="text-xl text-gray-700 mb-4">{error}</p>
          </div>
        )}

        {studentData && !loading && (
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-8 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-3xl font-bold mb-2">Certificate Verified</h2>
            </div>

            <div className="p-8">
              <div className="border-l-4 border-blue-600 pl-6 mb-8">
                <h3 className="text-2xl font-bold text-gray-800">
                  {studentData.studentName}
                </h3>
                <p className="text-gray-600">Student Code: {studentData.studentId}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Registration Number</p>
                  <p className="text-lg font-semibold">{studentData.registrationNumber}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">College</p>
                  <p className="text-lg font-semibold">{studentData.collegeName}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="text-lg font-semibold">{studentData.department}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Year</p>
                  <p className="text-lg font-semibold">{studentData.year}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                  <p className="text-sm text-blue-700">Internship Domain</p>
                  <p className="text-lg font-semibold text-blue-900">{studentData.internshipDomain}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                  <p className="text-sm text-blue-700">Duration</p>
                  <p className="text-lg font-semibold text-blue-900">{studentData.internshipDuration}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!studentData && !error && !loading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🎓</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Verify Your Certificate</h3>
            <p className="text-gray-600">Enter a Student ID above to verify</p>
          </div>
        )}
      </div>
    </div>
  );
}