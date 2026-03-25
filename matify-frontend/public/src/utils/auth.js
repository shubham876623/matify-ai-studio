
export const isLoggedIn = () => {
  const token = localStorage.getItem("access_token");
  
  console.log(token)
  return !!token; 
};
