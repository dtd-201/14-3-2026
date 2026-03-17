import useUser from "../hooks/UseUser";

function ListUser() {
  const { data, isLoading } = useUser();

  if (isLoading) return <p>Loading...</p>;

  if (!data) return <p>No user data</p>;

  return (
    <div>
      <h2>User Info</h2>

      <p>ID: {data._id}</p>
      <p>MSSV: {data.identityCode}</p>
      <p>Role: {data.systemRole}</p>
      <p>Department: {data.department}</p>
      <p>Email: {data.email}</p>
      <p>Name: {data.fullName}</p>
      <p>Phone: {data.phoneNumber}</p>
    </div>
  );
}

export default ListUser;