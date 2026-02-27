import React from "react";

export const Header = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <h1
        style={{
          color: "white",
          margin: "0",
          padding: "25px",
          justifyContent: "left",
          textAlign: "center",
        }}
      >
        Shopping Store
      </h1>
      <div
        className="navbar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "right",
        }}
      >
        <p className="nav">Home</p>
        <p className="nav">About</p>
        <p className="nav">Connect</p>
      </div>
    </div>
  );
};
