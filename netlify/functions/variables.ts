exports.handler = async (event, context) => {
  console.log('Todas las variables:', process.env);
  const myVar = process.env.MY_IMPORTANT_VARIABLE;
  
  if (!myVar) {
    throw new Error('Missing myImportantVariable');
  }
  
  console.log('hola mundo desde los logs');
  return {
    statusCode: 200,
    body: JSON.stringify({ 
      message: "hello variables",
      value: myVar 
    })
  };
};