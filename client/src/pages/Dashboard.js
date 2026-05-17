function Dashboard() {

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
    <div className="dashboard">

      <div className="dashboard-box">

        <h1>Dashboard</h1>

        <p>
          Authentication Successful
        </p>

        <button onClick={logout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;