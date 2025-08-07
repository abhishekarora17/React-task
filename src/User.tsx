type UserProps = {
  user?: {
    name: string;
    age: number;
  };
};

function User({ user = { name: "Abhisek", age: 0 } }: UserProps) {
  return (
    <div>
      <h1>User Object Prop Component</h1>
      <p>User Name: {user.name}</p>
      <p>User Age: {user.age}</p>
    </div>
  );
}

export default User;
