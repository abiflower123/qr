import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function VerificationPage() {
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://192.168.1.14:5000';
  const { studentId: urlStudentId } = useParams();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [studentId, setStudentId] = useState(urlStudentId || '');

  // Auto-fetch if studentId is in URL (QR code scan)
  useEffect(() => {
    if (urlStudentId) {
      console.log('QR Code scanned, loading student ID:', urlStudentId);
      fetchStudentData(urlStudentId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlStudentId]);

  const fetchStudentData = async (id) => {
    setLoading(true);
    setError(null);
    setStudentData(null);

    try {
      console.log('Fetching student data for ID:', id);
      const res = await fetch(`${API_BASE_URL}/api/students/${id}`);
      const data = await res.json();

      console.log('API Response:', data);

      if (!res.ok) {
        throw new Error(data.message || 'Certificate not found');
      }

      if (!data.verified) {
        throw new Error('Invalid or Unverified Certificate');
      }

      setStudentData(data.data);
    } catch (err) {
      console.error('Error fetching student:', err);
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

        {/* Search Section - Only show if not auto-loading from QR */}
        {!urlStudentId && (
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
        )}

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Verifying certificate...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center border-4 border-red-500">
            <div className="text-red-500 text-6xl mb-4">❌</div>
            <h2 className="text-3xl font-bold text-red-700 mb-2">Verification Failed</h2>
            <p className="text-xl text-gray-700 mb-4">{error}</p>
            <p className="text-gray-600 mb-6">
              This certificate could not be verified. Please check the Student ID and try again.
            </p>
            {urlStudentId && (
              <button
                onClick={() => window.location.href = '/'}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Try Another ID
              </button>
            )}
          </div>
        )}

        {/* Success State - Verified Certificate */}
        {studentData && !loading && (
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-8 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-3xl font-bold mb-2">Certificate Verified</h2>
              <p className="text-green-100">
                This is an authentic internship certificate issued by S Mark Solutions
              </p>
            </div>

            {/* Certificate Details */}
            <div className="p-8">
              <div className="border-l-4 border-blue-600 pl-6 mb-8">
                <h3 className="text-2xl font-bold text-gray-800">
                  {studentData.studentName}
                </h3>
                <p className="text-gray-600">Student Code: {studentData.studentId}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Registration Number</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {studentData.registrationNumber}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">College Name</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {studentData.collegeName}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Department</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {studentData.department}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Year</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {studentData.year}
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                  <p className="text-sm text-blue-700 mb-1">Internship Domain</p>
                  <p className="text-lg font-semibold text-blue-900">
                    {studentData.internshipDomain}
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                  <p className="text-sm text-blue-700 mb-1">Duration</p>
                  <p className="text-lg font-semibold text-blue-900">
                    {studentData.internshipDuration}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between flex-wrap gap-4 text-sm text-gray-600">
                  <p>🔒 Verified by S Mark Solutions</p>
                  <p>Verified on: {new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Verify Another Button */}
              {urlStudentId && (
                <div className="mt-6 text-center">
                  <button
                    onClick={() => window.location.href = '/'}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Verify Another Certificate
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Initial State - No search yet */}
        {!studentData && !error && !loading && !urlStudentId && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🎓</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Verify Your Certificate
            </h3>
            <p className="text-gray-600 mb-4">
              Enter a Student ID above to verify an internship certificate
            </p>
            <div className="mt-8 text-left max-w-md mx-auto bg-blue-50 p-6 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-3">How to verify:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>📱 <strong>Scan QR Code:</strong> Use your phone camera to scan the QR code on the certificate</li>
                <li>🔢 <strong>Manual Entry:</strong> Enter the Student ID shown on the certificate</li>
                <li>✅ <strong>Instant Verification:</strong> View authentic certificate details immediately</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}