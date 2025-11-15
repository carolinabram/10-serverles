exports.handler = async (event:any, context: any) => {
  const users = [
    { id: 1, name: "Ana" },
    { id: 2, name: "Carlos" }
  ];
  
  return {
    statusCode: 200,
    body: JSON.stringify(users)
  };
};