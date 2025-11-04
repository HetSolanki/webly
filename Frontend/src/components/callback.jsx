import queryString from "query-string";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { requestAccessToken } from "../handlers/requestAccessToken";

export default function Callback() {
  const navigate = useNavigate();
  const [loading, _] = useState(true);
  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = queryString.parse(window.location.search);
      const result = await requestAccessToken(urlParams.code);
      if (!result.success) {
        alert(result.error || "Authentication failed. Please try again.");
        return;
      }
      navigate("/dashboard");
    };
    handleCallback();
  }, []);
  return (
    loading && (
      <div className="flex items-center justify-center min-h-screen">
        <div>Authenticating...</div>
      </div>
    )
  );
}
