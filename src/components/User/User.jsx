import React from "react";
import { useParams } from "react-router-dom";

function User() {
  const { userId } = useParams();
  return <div className="bg-amber-300 m-2 text-center text-3xl p-4 text-white">User: {userId}</div>;
}

export default User;
